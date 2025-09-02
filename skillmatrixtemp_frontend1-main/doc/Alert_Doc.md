# Alert Documentation

## Table of Contents

1. [Instruction](#instruction)
2. [Snackbar Alert](#snackbar-alert)
3. [Popup Alert](#popup-alert)
4. [Examples](#examples)

## Instruction

To use the alert functionality in your components, import the `useAlert` hook from your context file and destructure the relevant functions. Here’s how to get started:

```javascript
import { useAlert } from '../hooks/useContextStore';

const { showAlert, showPopup } = useAlert();
```

## Snackbar Alert

Snackbar alerts are used to display brief messages at the bottom of the screen. They automatically disappear after a short duration. You can use the following functions to trigger different types of snackbar alerts:

1.Error Snackbar Alert:

```javascript
showAlert({
  message: 'Your error message here',
  status: 'error',
});
```

This function displays an error snackbar with the specified message.

2.Success Snackbar Alert:

```javascript
showAlert({
  message: 'Your error message here',
  status: 'success',
});
```

This function displays a success snackbar with the specified message.

3.Error Snackbar Alert:

```javascript
showAlert({
  message: 'Your error message here',
  status: 'info',
});
```

This function displays an informational snackbar with the specified message.

4.Error Snackbar Alert:

```javascript
showAlert({
  message: 'Your error message here',
  status: 'warning',
});
```

This function displays a warning snackbar with the specified message.

## Popup Alert

Popup alerts are modal dialogs that require user interaction. They can be customized with various options such as buttons and click behaviors. Use the following functions to show different types of popup alerts:

1.Error Popup Alert:

```javascript
showPopup({
  title: 'Error Title',
  message: 'Your error message here',
  status: 'error',
  allowOutsideClick: true, // Whether clicking outside the popup closes it
  showCancelButton: true, // Whether to show a cancel button
  confirmButtonText: 'Confirm', // Text for the confirm button
});
```

This function displays an error popup with the specified configuration.

2.Success Popup Alert:

```javascript
showPopup({
  title: 'Success Title',
  message: 'Your success message here',
  status: 'success',
  allowOutsideClick: true, // Whether clicking outside the popup closes it
  showCancelButton: false, // Whether to show a cancel button
  confirmButtonText: 'OK', // Text for the confirm button
});
```

This function displays a success popup with the specified configuration.

3.Info Popup Alert:

```javascript
showPopup({
  title: 'Info Title',
  message: 'Your info message here',
  status: 'info',
  allowOutsideClick: false,
  showCancelButton: false,
  confirmButtonText: 'Got it',
});
```

This function displays an informational popup with the specified configuration.

4.Warning Popup Alert:

```javascript
showPopup({
  title: 'Warning Title',
  message: 'Your warning message here',
  status: 'warning',
  allowOutsideClick: false,
  showCancelButton: true,
  confirmButtonText: 'Proceed',
});
```

This function displays a warning popup with the specified configuration.

## examples

### Snackbar Alert Examples

```javascript
showAlert({
  message: 'An error occurred while processing your request.',
  status: 'error',
});
```

### Popup Alert Examples

```javascript
showPopup({
  title: 'Error!',
  message: 'There was an issue with your submission.',
  status: 'error',
  allowOutsideClick: true,
  showCancelButton: true,
  confirmButtonText: 'Retry',
})
  .then((result) => {
    if (result === 'isConfirmed') {
      // Handle confirmation action
      console.log('User confirmed the action.');
    } else if (result === 'dismiss') {
      // Handle dismissal action
      console.log('User dismissed the popup.');
    }
  })
  .catch((error) => {
    // Handle any potential errors
    console.error('An error occurred:', error);
  })
  .finally(() => {
    // Cleanup actions or additional handling after confirmation or dismissal
    console.log('Popup alert process is completed.');
  });
```
