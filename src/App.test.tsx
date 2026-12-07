import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./connection/supabaseClient', () => ({ supabase: {} }));

jest.mock('./hooks/useCategories', () => ({
  useCategories: () => [
    { id: '1', name: 'Local news', key: 'local-news', icon: () => null },
  ],
}));

jest.mock('./components/StoriesSection', () => {
  const { useParams } = jest.requireActual<typeof import('react-router')>('react-router');

  return function StoryRoute() {
    return useParams().categoryName ?? null;
  };
});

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
