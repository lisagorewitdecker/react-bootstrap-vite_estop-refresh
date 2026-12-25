import {fireEvent, render, screen} from '@testing-library/react';
import {afterEach, describe, expect, it, vi} from 'vitest';

import ScrollToTop from './ScrollToTop';

afterEach(() => {
    document.documentElement.scrollTop = 0;
});

describe('ScrollToTop', () => {
    it('shows only after scrolling to the configured threshold', () => {
        render(<ScrollToTop top={100}/>);

        expect(screen.queryByRole('button', {name: 'Scroll to top'})).not.toBeInTheDocument();

        document.documentElement.scrollTop = 101;
        fireEvent.scroll(window);

        expect(screen.getByRole('button', {name: 'Scroll to top'})).toBeInTheDocument();
    });

    it('allows a custom click handler and accessible label', () => {
        document.documentElement.scrollTop = 101;
        const onClick = vi.fn();

        render(<ScrollToTop aria-label="Return upward" onClick={onClick}/>);
        fireEvent.click(screen.getByRole('button', {name: 'Return upward'}));

        expect(onClick).toHaveBeenCalledOnce();
    });

    it('does not inject an inline style element', () => {
        const styleCountBefore = document.head.querySelectorAll('style').length;

        render(<ScrollToTop/>);

        expect(document.head.querySelectorAll('style')).toHaveLength(styleCountBefore);
    });
});