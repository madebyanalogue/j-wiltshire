export function useHeroNav() {
  const overHero = useState('navOverHero', () => false)

  function setOverHero(value) {
    overHero.value = Boolean(value)
  }

  return {
    overHero,
    setOverHero,
  }
}
