import post from './post'
import category from './category'
import author from './author'
import service from './service'
import product from './product'
import project from './project'
import siteMedia from './siteMedia'

// Sanity (project qwykrhsh, dataset production): services, products, blog,
// projects aur site media. Jab tak Sanity mein service/product documents
// publish nahi hote, website static data (src/data) dikhati hai.
export const schemaTypes = [
  service,
  product,
  post,
  category,
  author,
  project,
  siteMedia,
]

// Export individual schemas for flexibility
export {
  service,
  product,
  post,
  category,
  author,
  project,
  siteMedia,
}
