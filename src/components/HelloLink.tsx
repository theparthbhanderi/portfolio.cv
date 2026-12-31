import { ArrowUpRight } from 'lucide-react'
import clsx from 'clsx'

type HelloLinkProps = {
  href: string
  children: string
  tone?: 'accent' | 'ink'
}

export function HelloLink({ href, children, tone = 'accent' }: HelloLinkProps) {
  return (
    <a className={clsx('hello', tone === 'ink' && 'hello-light')} href={href}>
      {children}
      <span className="hello-icon" aria-hidden="true">
        <ArrowUpRight size={14} strokeWidth={1.75} />
      </span>
    </a>
  )
}
