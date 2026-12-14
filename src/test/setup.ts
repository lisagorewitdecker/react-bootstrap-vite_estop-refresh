import '@testing-library/jest-dom/vitest';
import {cleanup} from '@testing-library/react';
import {JSDOM} from 'jsdom';
import {afterEach} from 'vitest';

const storageWindow = new JSDOM('', {url: 'http://localhost/'}).window;

Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: storageWindow.localStorage
});

afterEach(() => {
    cleanup();
    localStorage.clear();
});