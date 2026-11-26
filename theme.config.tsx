import { Footer, Navbar } from 'nextra-theme-docs'

const config = {
  navbar: (
    <Navbar
      logo={
        <span className='flex items-center gap-2'>
          <img src='/logo-small.svg' alt='' width={22} height={22} className='brand-mark brand-mark-light' />
          <img src='/logo-small-dark.svg' alt='' width={22} height={22} className='brand-mark brand-mark-dark' />
          <strong>Maitask Docs</strong>
        </span>
      }
      projectLink='https://github.com/maitask'
    />
  ),
  docsRepositoryBase: 'https://github.com/maitask/docs/tree/main',
  footer: <Footer>{`MIT ${new Date().getFullYear()} © Maitask`}</Footer>,
  feedback: {
    content: 'Question or issue? Open a discussion.'
  },
  editLink: 'Edit this page on GitHub',
  toc: {
    backToTop: 'Back to top'
  },
  sidebar: {
    autoCollapse: true,
    defaultMenuCollapseLevel: 1
  }
}

export default config
