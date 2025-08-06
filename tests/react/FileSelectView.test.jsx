import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../../src/renderer/context/AppContext.jsx';
import FileSelectView from '../../src/renderer/views/FileSelectView.jsx';

/**
 * React 測試：檢查初始狀態下「下一步」按鈕是否被禁用。
 */
test('Next button should be disabled when no file selected', () => {
  render(
    <AppProvider>
      <MemoryRouter>
        <FileSelectView />
      </MemoryRouter>
    </AppProvider>
  );
  const nextButton = screen.getByRole('button', { name: /下一步/ });
  expect(nextButton).toBeDisabled();
});