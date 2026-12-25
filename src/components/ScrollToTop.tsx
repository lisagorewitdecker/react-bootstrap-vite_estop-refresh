import {useSyncExternalStore} from 'react';
import type {ButtonHTMLAttributes} from 'react';

type ScrollToTopProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    top?: number;
    smooth?: boolean;
};

const subscribeToScroll = (onStoreChange: () => void) => {
    window.addEventListener('scroll', onStoreChange, {passive: true});

    return () => window.removeEventListener('scroll', onStoreChange);
};

const getScrollTop = () => window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;

const ScrollToTop = ({top = 20, smooth = false, className, onClick, ...buttonProps}: ScrollToTopProps) => {
    const isVisible = useSyncExternalStore(subscribeToScroll, () => getScrollTop() >= top, () => false);

    if (!isVisible) {
        return null;
    }

    const handleClick: ButtonHTMLAttributes<HTMLButtonElement>['onClick'] = (event) => {
        if (onClick) {
            onClick(event);
            return;
        }

        window.scrollTo({top: 0, behavior: smooth ? 'smooth' : 'instant'});
    };

    return (
        <button
            {...buttonProps}
            type="button"
            className={['scroll-to-top', className].filter(Boolean).join(' ')}
            aria-label={buttonProps['aria-label'] ?? 'Scroll to top'}
            onClick={handleClick}
        >
            <svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24">
                <path fill="black" d="M12 4 3 13h5v7h8v-7h5z"/>
            </svg>
        </button>
    );
};

export default ScrollToTop;