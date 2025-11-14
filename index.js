import { useObserver } from '@/js/composables/use-observer.js'
import { getElement } from '@/js/composables/dom-manipulator.js'

/**
 * Executes a callback function (`fn`) when the specified DOM element becomes visible
 * in the viewport, using IntersectionObserver. Automatically stops observing after first trigger.
 *
 * Useful for lazy-loading data, components, or animations when an element enters the viewport.
 *
 * @param {Function} importFn - The function to execute when the element becomes visible.
 * @param {string} element - A CSS selector for the element to observe.
 * @param {string} args - arguments function
 * @param {IntersectionObserverInit} [options={ threshold: 0, rootMargin: '100px' }] - Optional IntersectionObserver settings.
 * @returns {Object} The observer instance with control methods like `stopObserving()`.
 */
export function useLoadFunction(importFn, element, args = [], options = { threshold: 0, rootMargin: '100px' }) {
    const targetElement = getElement(element)

    let observer = useObserver({
        onIntersection: async () => {
            const module = await importFn()

            if (!module) {
                return
            }

            const fn = Object.values(module)[0]
            if (typeof fn === 'function') {
                fn(...args)
            }

            observer.stopObserving()
        },
        options,
        targetSelector: targetElement,
    })

    return observer
}