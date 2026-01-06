$(document).ready(function() {
	let screen = '0';
	let storedNumber = '';
	let operation = '';
	let startNewNumber = false;

	function updateScreen() {
		$('#display').text(screen);
	}

	// Number buttons - just stick digits together
	$('[data-action="number"]').click(function() {
		$('#display').addClass('display-active');
		let digit = $(this).data('value').toString();
		
		if (startNewNumber || screen === '0') {
			screen = digit;
			startNewNumber = false;
		} else {
			screen = screen + digit;  // Just stick them together like "1" + "8" = "18"
		}
		updateScreen();
	});

	// Operator buttons
	$('[data-action="operator"]').click(function() {
		$('#display').addClass('display-active');
		storedNumber = screen;
		operation = $(this).data('value').toString();
		startNewNumber = true;
	});

	// Equals button
	$('[data-action="equals"]').click(function() {
		if (storedNumber !== '' && operation !== '') {
			let num1 = parseFloat(storedNumber);
			let num2 = parseFloat(screen);
			let result = 0;
			
			if (operation === '+') {
				result = num1 + num2;
			} else if (operation === '-') {
				result = num1 - num2;
			} else if (operation === '*') {
				result = num1 * num2;
			} else if (operation === '/') {
				result = num1 / num2;
			} else if (operation === '%') {
				result = num1 % num2;
			}
			
			screen = result.toString();
			storedNumber = '';
			operation = '';
			startNewNumber = true;
			updateScreen();
		}
	});

	// Clear button
	$('[data-action="clear"]').click(function() {
		$('#display').removeClass('display-active');
		screen = '0';
		storedNumber = '';
		operation = '';
		startNewNumber = false;
		updateScreen();
	});

	// Decimal button
	$('[data-action="decimal"]').click(function() {
		$('#display').addClass('display-active');
		if (startNewNumber) {
			screen = '0.';
			startNewNumber = false;
		} else if (screen.indexOf('.') === -1) {
			screen = screen + '.';
		}
		updateScreen();
	});

	// Back button
	$('[data-action="back"]').click(function() {
		if (screen.length > 1) {
			screen = screen.slice(0, -1);
		} else {
			screen = '0';
		}
		updateScreen();
	});

	updateScreen();
});
