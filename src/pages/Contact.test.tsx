import {fireEvent, render, screen, waitFor} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

import Contact from './Contact';

describe('Contact', () => {
    let fetchMock: ReturnType<typeof vi.fn>;

    beforeEach(() => {
        fetchMock = vi.fn().mockResolvedValue({ok: true});
        vi.stubGlobal('fetch', fetchMock);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    const fillRequiredFields = () => {
        fireEvent.change(screen.getByLabelText('Full Name'), {target: {value: 'Jamie Example'}});
        fireEvent.change(screen.getByLabelText('Phone Number'), {target: {value: '415-555-1212'}});
    };

    it('submits the contact form with an empty honeypot field', async () => {
        const {container} = render(<Contact/>);
        fillRequiredFields();
        expect(container.querySelector('input[name="bot-field"]')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', {name: 'Send Request'}));

        await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
        const body = fetchMock.mock.calls[0][1].body as string;
        const formData = new URLSearchParams(body);
        expect(formData.get('form-name')).toBe('contact');
        expect(formData.get('bot-field')).toBe('');
    });

    it('does not post when the honeypot is filled and still displays success', async () => {
        const {container} = render(<Contact/>);
        fillRequiredFields();
        fireEvent.change(container.querySelector('input[name="bot-field"]')!, {target: {value: 'spam'}});

        fireEvent.click(screen.getByRole('button', {name: 'Send Request'}));

        expect(await screen.findByText('Message Sent!')).toBeInTheDocument();
        expect(fetchMock).not.toHaveBeenCalled();
    });
});