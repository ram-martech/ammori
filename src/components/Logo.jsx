import mark from '../assets/brand/ammori-mark.svg'
import wordmark from '../assets/brand/ammori-wordmark.svg'
import emblem from '../assets/brand/ammori-emblem.svg'
import stamp from '../assets/brand/ammori-stamp.svg'

export const logoFiles = { mark, wordmark, emblem, stamp }

export function HeaderLogo() {
  return (
    <span className="flex items-center gap-2">
      <img src={mark} alt="" className="h-10 w-10 sm:h-11 sm:w-11" width="44" height="44" />
      <img src={wordmark} alt="AMMORI" className="h-7 w-auto sm:h-8" height="32" />
    </span>
  )
}
