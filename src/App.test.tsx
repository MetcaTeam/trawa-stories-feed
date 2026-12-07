import { fireEvent, render, screen } from '@testing-library/react';
import { useParams } from 'react-router';
import { expect, test, vi } from 'vitest';
import App from './App';

vi.mock('./connection/supabaseClient', () => ({ supabase: {} }));

vi.mock('./hooks/useCategories', () => ({
  useCategories: () => [
    { id: '1', name: 'Local news', key: 'local-news', icon: () => null },
  ],
}));

vi.mock('./components/StoriesSection', () => ({
  default: function StoryRoute() {
    return useParams().categoryName ?? null;
  },
}));

test('opens the selected category from the home page', async () => {
  window.history.replaceState({}, '', '/');
  render(<App />);

  expect(screen.getByText('Trawa')).toBeInTheDocument();
  fireEvent.click(screen.getByText('Local news'));

  expect(await screen.findByText('local-news')).toBeInTheDocument();
  expect(window.location.pathname).toBe('/story/local-news');
});

test('opens the test page directly', () => {
  window.history.replaceState({}, '', '/test');
  render(<App />);

  expect(screen.getByText('TestComponent')).toBeInTheDocument();
});
