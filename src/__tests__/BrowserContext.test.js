import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import { BrowserProvider, useBrowser } from '../utils/BrowserContext';

// Mock component to test the BrowserContext
const TestComponent = () => {
  const { 
    tabs, 
    activeTabId, 
    createTab, 
    closeTab, 
    setActiveTab,
    navigate,
    updateTab,
    goBack,
    goForward,
    reload,
    darkMode,
    toggleDarkMode
  } = useBrowser();

  return (
    <div>
      <div data-testid="tabs-count">{tabs.length}</div>
      <div data-testid="active-tab-id">{activeTabId}</div>
      <div data-testid="dark-mode">{darkMode ? 'dark' : 'light'}</div>
      
      <button data-testid="create-tab" onClick={() => createTab()}>Create Tab</button>
      <button data-testid="close-tab" onClick={() => closeTab(activeTabId)}>Close Tab</button>
      <button data-testid="toggle-dark-mode" onClick={toggleDarkMode}>Toggle Dark Mode</button>
      
      {tabs.map(tab => (
        <div key={tab.id} data-testid={`tab-${tab.id}`}>
          <span data-testid={`tab-url-${tab.id}`}>{tab.url}</span>
          <button 
            data-testid={`set-active-${tab.id}`} 
            onClick={() => setActiveTab(tab.id)}
          >
            Set Active
          </button>
          <button 
            data-testid={`navigate-${tab.id}`} 
            onClick={() => navigate('https://example.com')}
          >
            Navigate
          </button>
        </div>
      ))}
    </div>
  );
};

describe('BrowserContext', () => {
  test('should create a default tab on initialization', () => {
    render(
      <BrowserProvider>
        <TestComponent />
      </BrowserProvider>
    );
    
    expect(screen.getByTestId('tabs-count').textContent).toBe('1');
  });

  test('should create a new tab when createTab is called', () => {
    render(
      <BrowserProvider>
        <TestComponent />
      </BrowserProvider>
    );
    
    fireEvent.click(screen.getByTestId('create-tab'));
    expect(screen.getByTestId('tabs-count').textContent).toBe('2');
  });

  test('should close a tab when closeTab is called', () => {
    render(
      <BrowserProvider>
        <TestComponent />
      </BrowserProvider>
    );
    
    // Create an extra tab first
    fireEvent.click(screen.getByTestId('create-tab'));
    expect(screen.getByTestId('tabs-count').textContent).toBe('2');
    
    // Close the active tab
    fireEvent.click(screen.getByTestId('close-tab'));
    expect(screen.getByTestId('tabs-count').textContent).toBe('1');
  });

  test('should toggle dark mode', () => {
    render(
      <BrowserProvider>
        <TestComponent />
      </BrowserProvider>
    );
    
    // Default should be light mode
    expect(screen.getByTestId('dark-mode').textContent).toBe('light');
    
    // Toggle to dark mode
    fireEvent.click(screen.getByTestId('toggle-dark-mode'));
    expect(screen.getByTestId('dark-mode').textContent).toBe('dark');
    
    // Toggle back to light mode
    fireEvent.click(screen.getByTestId('toggle-dark-mode'));
    expect(screen.getByTestId('dark-mode').textContent).toBe('light');
  });

  test('should navigate to a new URL', () => {
    render(
      <BrowserProvider>
        <TestComponent />
      </BrowserProvider>
    );
    
    const activeTabId = screen.getByTestId('active-tab-id').textContent;
    
    // Navigate to example.com
    fireEvent.click(screen.getByTestId(`navigate-${activeTabId}`));
    
    // Check if the URL was updated
    expect(screen.getByTestId(`tab-url-${activeTabId}`).textContent).toBe('https://example.com');
  });
});