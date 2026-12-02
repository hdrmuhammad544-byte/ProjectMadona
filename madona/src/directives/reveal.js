const observerMap = new WeakMap()

function getObserverOptions(delay) {
  return {
    delay: typeof delay === 'number' ? delay : 0,
  }
}

export const revealDirective = {
  mounted(el, binding) {
    const { delay } = getObserverOptions(binding.value?.delay)

    el.classList.add('reveal-item')
    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`
    }

    if (typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
            observer.disconnect()
            observerMap.delete(el)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    observer.observe(el)
    observerMap.set(el, observer)
  },

  unmounted(el) {
    const observer = observerMap.get(el)
    if (observer) {
      observer.disconnect()
      observerMap.delete(el)
    }
  },
}

