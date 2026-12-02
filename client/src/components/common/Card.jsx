import { classNames } from '../../utils/format'

export default function Card({ children, className, as: Tag = 'section', ...props }) {
  return (
    <Tag className={classNames('card p-5', className)} {...props}>
      {children}
    </Tag>
  )
}
