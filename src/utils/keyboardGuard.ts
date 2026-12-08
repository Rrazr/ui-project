import { Keyboard } from 'react-native';

export function guardKeyboardPress(action: () => void) {
  return () => {
    if (Keyboard.isVisible()) {
      Keyboard.dismiss();
      return;
    }
    action();
  };
}
