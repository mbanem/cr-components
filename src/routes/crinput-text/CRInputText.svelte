<script lang="ts" module>
	export function capitalizeText(str: string): string {
		return str
			.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
			.replace(/\b\w/g, (char) => char.toUpperCase());
	}
</script>

<script lang="ts">
	import { tick } from 'svelte';
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { setCssVarColor } from '#lib/utils/client-helpers.js';

	const VALID_EVENTS = [
		'Enter',
		'input',
		'change',
		'keyup',
		'keypress',
		'keydown',
		'blur',
		'focus',
		'paste',
		'mouseenter',
		'mouseleave'
	] as const;

	// type TSingleReportOn = (typeof VALID_EVENTS)[number];

	// // export type TSingleReportOn = 'Enter' | 'input' | 'change' | 'keyup' | 'keypress' | 'keydown' | 'blur' | 'focus' | 'paste';
	// type TReportOnUnion<T extends string = TSingleReportOn> = T | `${T}|${T}` | `${T}|${T}|${T}`;

	// type TReportOn = TReportOnUnion | TSingleReportOn[];

	type TCapitalize =
		'lowercase' | 'uppercase' | 'capitalize' | 'paste' | 'keyup' | 'keydown' | 'none';

	interface PROPS extends Partial<HTMLInputAttributes> {
		label: string;
		reportOn?: TReportOnInput;
		onValueChange?: (val: string) => void;
		minLength?: string;
		maxLength?: string;
		capitalize?: TCapitalize;
		isDisabled?: boolean;
		allowedChars?: string;
		notAllowedChar?: string;
		isErroneous?: (val: string) => string;
	}

	let {
		label,
		reportOn = 'keyup',
		onValueChange,
		capitalize = 'none',
		value = $bindable(''),
		minLength = '2',
		maxLength = '24',
		class: className = '',
		isDisabled = false,
		allowedChars = '',
		notAllowedChar = $bindable(),
		isErroneous,

		...restProps
	}: PROPS = $props();

	const doubleTripleRx: RegExp = /([a-zA-Z])\1\1|--/g;
	// derived.by is an arrow function and so it is reactive
	// for all its variables involved
	const rxAllowed = $derived.by(() => {
		const all = allowedChars?.replace(/[\[\]]/g, '');
		return new RegExp(`[${all}]`);
	});

	let s = $state({
		isFocused: false,
		placeholder: '',
		isDirty: value.length > 0 && value.length < 2,
		minLength: Number(minLength),
		maxLength: Number(maxLength)
	});
	const minLengthError = `Must be at least ${s.minLength} characters and this is a very big message abowe the limit`;
	const maxLengthError = `Must be at most ${s.maxLength} characters`;
	let errorMessage = $derived.by(() => {
		if (!s.isDirty && !s.isFocused) return '';
		if (s.isFocused && !value) {
			return '';
		}
		return value.length <= s.minLength - 1
			? minLengthError
			: value.length > s.maxLength - 1
				? maxLengthError
				: '';
	});

	let inputEl: HTMLInputElement | undefined = undefined;
	let inTheMiddle = $derived.by(() => {
		if (!inputEl || inputEl.selectionEnd === null) {
			return false;
		}
		return inputEl.selectionEnd < value.length;
	});
	let prettyLabel = $derived(capitalizeText(label));
	let isLabelFloating = $derived(value || s.isFocused || errorMessage.length > 0 || s.placeholder);
	let hasError = $derived(Boolean(errorMessage) && errorMessage === minLengthError);

	function handlePaste(e: ClipboardEvent) {
		e.preventDefault();

		// 1. Get plain text from clipboard
		const pastedText = e.clipboardData?.getData('text') || '';

		// 5. Update Svelte state
		const cap = capitalizeText(pastedText);

		value = capitalizeText(value + cap);
		s.isDirty = true;
		dispatchValue('paste' as TSingleReportOn);
	}

	// this is a runtime parser so thereis not TypeScript here
	export function parseTriggers(reportOn: TReportOnInput): TSingleReportOn[] {
		let rawTriggers: string[] = [];

		if (Array.isArray(reportOn)) {
			rawTriggers = reportOn as TSingleReportOn[];
		} else if (typeof reportOn === 'string') {
			rawTriggers = reportOn.split('|').map((t) => t.trim());
		}

		// This safely discards unrecognized random strings
		return rawTriggers.filter((t): t is TSingleReportOn =>
			VALID_EVENTS.includes(t as TSingleReportOn)
		);
	}
	function dispatchValue(reportOn: TSingleReportOn) {
		if (!onValueChange) return;

		const triggers = parseTriggers(reportOn);

		// if (triggers.length === 0) {
		// 	console.warn('No valid report triggers found for:', reportOn);
		// 	return;
		// }
		if (triggers.includes(reportOn)) {
			onValueChange(value);
		}
	}

	function handleInput(e: Event) {
		const el = e.target as HTMLInputElement;
		if (!inTheMiddle) {
			let newValue = el.value;

			if (capitalize === 'lowercase') {
				newValue = newValue.toLowerCase();
			} else if (capitalize === 'uppercase') {
				newValue = newValue.toUpperCase();
			} else if (capitalize === 'capitalize') {
				newValue = capitalizeText(newValue);
			}

			if (value !== newValue) {
				value = newValue;
			}
		}
		// if (reportOn.includes(e.type)) {
		dispatchValue(e.type as TSingleReportOn);
		// }
	}

	function handleKeyup(e: KeyboardEvent) {
		dispatchValue(e.type as TSingleReportOn);
	}

	function handleBlur(e: FocusEvent) {
		s.isFocused = false;
		if (!value) {
			s.placeholder = 'Entry is required';
			setCssVarColor('--cr-input-placeholder-color', 'crimson');
		}
		tick().then(() => {
			return new Promise((resolve) => setTimeout(resolve, 300));
		});

		dispatchValue(e.type as TSingleReportOn);
	}

	function handleFocus(e: FocusEvent) {
		s.isDirty = false;
		setCssVarColor('--cr-label-focus-color', '0066cc');
		tick().then(() => {
			return new Promise((resolve) => setTimeout(resolve, 300));
		});
		s.isFocused = true;
		dispatchValue(e.type as TSingleReportOn);
	}

	function handleKeydown(e: KeyboardEvent) {
		const match = (value + e.key).match(doubleTripleRx);
		if (match && match[0]) {
			e.preventDefault();
			console.log('first test');
			const n = e.key === '-' ? 2 : 3;
			notAllowedChar = (e.key + match[0]).slice(0, n);
			return;
		}
		if ((!rxAllowed.test(e.key) || value.length === s.maxLength) && e.key !== 'Backspace') {
			e.preventDefault();
			console.log('second test');
			if (!rxAllowed.test(e.key) || (match && match[0])) {
				notAllowedChar = e.key + (match?.[0] ?? '');
			}
			return;
		}

		dispatchValue(e.type as TSingleReportOn);
	}
</script>

<div class={`cr-input-container ${className} ${isDisabled ? 'disabled' : ''}`}>
	<div class="input-wrapper">
		<input
			bind:this={inputEl}
			type="text"
			bind:value
			class="cr-input"
			class:has-error={hasError}
			disabled={isDisabled}
			{...restProps}
			oninput={handleInput}
			onkeyup={handleKeyup}
			onkeydown={handleKeydown}
			onpaste={handlePaste}
			onblur={handleBlur}
			onfocus={handleFocus}
			placeholder={s.placeholder}
		/>

		<label for="idSpan" class="floating-label" class:floating={isLabelFloating}>
			<span id="idSpan" class="label-text" class:floating={isLabelFloating}>
				{prettyLabel}
			</span>

			{#if errorMessage}
				<span class="error-text" title={errorMessage} style:color="crimson">
					&nbsp;{errorMessage}
				</span>
			{/if}
		</label>
	</div>
</div>
