import { Fragment, useEffect, useRef, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from 'react'
import { watchStage } from './conductor'

export type Side = 'left' | 'right' | 'top' | 'bottom'

interface StageProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  /** true bo'lsa, sahna hali ochilmaydi (masalan, portret yuklanishini kutadi) */
  hold?: boolean
}

/** Sahna: ekranga kirganda ichidagi barcha <Enter> va <Words> joyiga keladi. Sahna ichiga sahna qo'yilmaydi. */
export function Stage({ as: Tag = 'div', hold = false, ...rest }: StageProps) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!hold && ref.current) return watchStage(ref.current)
  }, [hold])
  return <Tag ref={ref} {...rest} />
}

interface EnterProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  /** Qaysi tomondan keladi. Berilmasa — ota elementdan (.enter-cols ustuniga qarab) olinadi */
  from?: Side
  /** Sahna ichidagi navbat: har biri bir zarb (--beat-time) */
  beat?: number
  /** Ekran chetidan keladi (bosh sahifadagi ism va portret) */
  far?: boolean
}

const beatStyle = (beat: number) => (beat ? ({ '--beat': beat } as CSSProperties) : undefined)

export function Enter({ as: Tag = 'div', from, beat = 0, far = false, className = '', ...rest }: EnterProps) {
  return <Tag data-from={from} style={beatStyle(beat)} className={`enter ${far ? 'enter-far' : ''} ${className}`} {...rest} />
}

interface SlideProps extends Omit<EnterProps, 'far'> {
  innerClassName?: string
  children: ReactNode
}

const TEXT_TAGS = ['p', 'h1', 'h2', 'h3', 'span']

/** Bitta narsadan iborat sahna: tashqi teg joyida turadi, ichidagisi keladi. */
export function Slide({ as = 'div', from, beat, innerClassName, children, ...rest }: SlideProps) {
  return (
    <Stage as={as} {...rest}>
      <Enter as={TEXT_TAGS.includes(as as string) ? 'span' : 'div'} from={from} beat={beat} className={innerClassName}>
        {children}
      </Enter>
    </Stage>
  )
}

/**
 * Sarlavha qoidasi: birinchi so'z chapdan, ikkinchisi tepadan, oxirgisi o'ngdan, oradagilar navbat bilan
 * pastdan va o'ngdan. Shunda hech bir so'z o'rnashib bo'lgan so'z ustidan o'tmaydi (matn ikki qatorli bo'lsa ham).
 */
function sideOf(i: number, count: number): Side {
  if (i === 0) return 'left'
  if (i === count - 1) return 'right'
  if (i === 1) return 'top'
  return i % 2 ? 'right' : 'bottom'
}

/** Matnni so'zlarga bo'ladi. Oraliqdagi bo'shliqlar haqiqiy — nusxalash va ekran o'quvchi uchun matn butun qoladi. */
export function Words({ text, beat = 0 }: { text: string; beat?: number }) {
  const words = text.split(' ')
  return words.map((word, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <Enter as="span" from={sideOf(i, words.length)} beat={beat + Math.min(i, 8)} className="enter-word">
        {word}
      </Enter>
    </Fragment>
  ))
}
