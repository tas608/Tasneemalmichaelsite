import { config, collection, singleton, fields } from '@keystatic/core';

export default config({
  storage: {
    kind: import.meta.env.PROD ? 'cloud' : 'local',
    pathPrefix: import.meta.env.PROD ? 'web' : undefined,
  },
  cloud: {
    project: 'tasneem/tasneemalmichaelsite',
  },

  collections: {
    roles: collection({
      label: 'Roles & Positions',
      slugField: 'organization',
      path: 'src/content/roles/*',
      format: { data: 'yaml' },
      columns: ['title', 'order', 'isCurrent', 'featured'],
      schema: {
        title: fields.text({ label: 'Job Title', validation: { isRequired: true } }),
        organization: fields.slug({ name: { label: 'Organization' } }),
        description: fields.text({ label: 'Description', multiline: true }),
        startDate: fields.text({
          label: 'Start Date',
          description: 'Format: YYYY-MM (e.g., 2025-06)',
        }),
        endDate: fields.text({
          label: 'End Date',
          description: 'Leave empty if current. Format: YYYY-MM',
        }),
        isCurrent: fields.checkbox({ label: 'Current Position', defaultValue: false }),
        featured: fields.checkbox({ label: 'Featured Role', defaultValue: false }),
        order: fields.integer({ label: 'Display Order', description: 'Lower numbers appear first' }),
      },
    }),

    education: collection({
      label: 'Education',
      slugField: 'institution',
      path: 'src/content/education/*',
      format: { data: 'yaml' },
      columns: ['degree', 'year', 'inProgress'],
      schema: {
        degree: fields.text({ label: 'Degree', validation: { isRequired: true } }),
        institution: fields.slug({ name: { label: 'Institution' } }),
        year: fields.integer({ label: 'Graduation Year', description: 'Leave empty if in progress' }),
        inProgress: fields.checkbox({ label: 'In Progress', defaultValue: false }),
      },
    }),

    publications: collection({
      label: 'Publications & Media',
      slugField: 'title',
      path: 'src/content/publications/*',
      format: { data: 'yaml' },
      columns: ['source', 'category', 'date'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        source: fields.text({ label: 'Publication/Source', validation: { isRequired: true } }),
        description: fields.text({ label: 'Description', multiline: true }),
        date: fields.date({ label: 'Publication Date', validation: { isRequired: true } }),
        url: fields.url({ label: 'Link URL', validation: { isRequired: true } }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Media Mention', value: 'mention' },
            { label: 'Published Work', value: 'published' },
          ],
          defaultValue: 'mention',
        }),
      },
    }),

    socialLinks: collection({
      label: 'Social Links',
      slugField: 'label',
      path: 'src/content/socialLinks/*',
      format: { data: 'yaml' },
      columns: ['platform', 'order'],
      schema: {
        label: fields.slug({ name: { label: 'Display Label' } }),
        platform: fields.select({
          label: 'Platform',
          options: [
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'Facebook', value: 'facebook' },
            { label: 'X (Twitter)', value: 'x' },
            { label: 'Bluesky', value: 'bluesky' },
            { label: 'Threads', value: 'threads' },
            { label: 'TikTok', value: 'tiktok' },
            { label: 'YouTube', value: 'youtube' },
            { label: 'Medium', value: 'medium' },
            { label: 'Substack', value: 'substack' },
            { label: 'GitHub', value: 'github' },
            { label: 'Website', value: 'website' },
          ],
          defaultValue: 'linkedin',
        }),
        url: fields.url({ label: 'Profile URL', validation: { isRequired: true } }),
        order: fields.integer({ label: 'Display Order', description: 'Lower numbers appear first' }),
      },
    }),
  },

  singletons: {
    hero: singleton({
      label: 'Hero Section',
      path: 'src/content/hero',
      format: { data: 'yaml' },
      schema: {
        name: fields.text({ label: 'Full Name', validation: { isRequired: true } }),
        nickname: fields.text({ label: 'Nickname', description: 'Shows on hover (e.g., "Tas")' }),
        intro: fields.text({ label: 'Introduction', multiline: true }),
        photo: fields.image({
          label: 'Photo',
          description: 'Portrait shown at the top of the page',
          directory: 'public/images/hero',
          publicPath: '/images/hero/',
          validation: { isRequired: true },
        }),
      },
    }),

    bio: singleton({
      label: 'About / Bio',
      path: 'src/content/bio',
      format: { data: 'yaml' },
      schema: {
        paragraphs: fields.array(
          fields.text({ label: 'Paragraph', multiline: true }),
          {
            label: 'Bio Paragraphs',
            itemLabel: (props) => props.value?.slice(0, 50) + '...',
          }
        ),
        photo: fields.image({
          label: 'Photo',
          description: 'Photo shown in the About section',
          directory: 'public/images/about',
          publicPath: '/images/about/',
          validation: { isRequired: true },
        }),
        photoAlt: fields.text({ label: 'Photo Alt Text' }),
        photoCaption: fields.text({ label: 'Photo Caption (optional)' }),
      },
    }),

    contact: singleton({
      label: 'Contact Information',
      path: 'src/content/contact',
      format: { data: 'yaml' },
      schema: {
        invitation: fields.text({ label: 'Invitation Text', multiline: true }),
        email: fields.text({ label: 'Email Address', validation: { isRequired: true } }),
        phone: fields.text({ label: 'Phone Number (optional)' }),
      },
    }),

    siteSettings: singleton({
      label: 'Site Settings',
      path: 'src/content/site-settings',
      format: { data: 'yaml' },
      schema: {
        title: fields.text({ label: 'Site Title' }),
        description: fields.text({ label: 'Meta Description', multiline: true }),
        ogImage: fields.image({
          label: 'Social Sharing Image',
          description: 'Shown when the site is shared. Use 1200 x 630 pixels',
          directory: 'public/images/share',
          publicPath: '/images/share/',
          validation: { isRequired: true },
        }),
      },
    }),
  },
});
