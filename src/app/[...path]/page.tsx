import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentPage } from '../../site/ContentPage'
import { contentPages, getContentPage } from '../../site/pages'

export const dynamicParams = false

export function generateStaticParams() {
  return contentPages.map(page => ({ path: page.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ path: string[] }>
}): Promise<Metadata> {
  const { path } = await params
  const page = getContentPage(path)
  if (!page) return {}
  return {
    title: page.title,
    description: page.description,
  }
}

export default async function ContentRoute({
  params,
}: {
  params: Promise<{ path: string[] }>
}) {
  const { path } = await params
  const page = getContentPage(path)
  if (!page) notFound()
  return <ContentPage page={page} />
}
