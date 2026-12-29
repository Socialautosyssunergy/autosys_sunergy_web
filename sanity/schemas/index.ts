import post from './post'
import category from './category'
import author from './author'
import siteMedia from './siteMedia'

// Sanity: blog + site media (photos/videos). Business data is static in code.
export const schemaTypes = [
  // Blog schemas only
  post, 
  category, 
  author,
  siteMedia
]

// Export individual schemas for flexibility
export { 
  post, 
  category, 
  author,
  siteMedia
}
