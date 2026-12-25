import {fireEvent, render, screen} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import {beforeEach, describe, expect, it, vi} from 'vitest';

import CookieBanner from './CookieBanner';

const CONSENT_KEY = 'estop_cookie_consent';
const renderCookieBanner = () => render(<MemoryRouter><CookieBanner/></MemoryRouter>);

beforeEach(() => {
    localStorage.clear();
});

describe('CookieBanner', () => {
    it('shows the banner and privacy link when consent is not stored', () => {
        renderCookieBanner();

        expect(screen.getByRole('complementary', {name: 'COOKIE POLICY'})).toBeInTheDocument();
        expect(screen.getByRole('link', {name: 'View Our Privacy Policy'})).toHaveAttribute('href', '/privacy-policy');
    });

    it('does not render when consent is already stored', () => {
        localStorage.setItem(CONSENT_KEY, 'true');

        renderCookieBanner();

        expect(screen.queryByRole('complementary', {name: 'COOKIE POLICY'})).not.toBeInTheDocument();
    });

    it('stores consent and hides the banner when accepted', () => {
        renderCookieBanner();

        fireEvent.click(screen.getByRole('button', {name: 'ACCEPT'}));

        expect(localStorage.getItem(CONSENT_KEY)).toBe('true');
        expect(screen.queryByRole('complementary', {name: 'COOKIE POLICY'})).not.toBeInTheDocument();
    });

    it('shows the banner when local storage cannot be read', () => {
        vi.spyOn(Object.getPrototypeOf(localStorage), 'getItem').mockImplementation(() => {
            throw new Error('Storage unavailable');
        });

        renderCookieBanner();

        expect(screen.getByRole('complementary', {name: 'COOKIE POLICY'})).toBeInTheDocument();
    });

    it('hides the banner when consent cannot be saved', () => {
        vi.spyOn(Object.getPrototypeOf(localStorage), 'setItem').mockImplementation(() => {
            throw new Error('Storage unavailable');
        });

        renderCookieBanner();
        fireEvent.click(screen.getByRole('button', {name: 'ACCEPT'}));

        expect(screen.queryByRole('complementary', {name: 'COOKIE POLICY'})).not.toBeInTheDocument();
    });
});