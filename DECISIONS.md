# Technical Decisions

## State Management - Context API vs Redux

I went with Context API instead of Redux. The main reason is that this app doesn't really need Redux's complexity. We're basically just managing a shopping cart and whether the drawer is open or not. Context API handles this fine and saves us from installing extra packages.

If the app was bigger with lots of different features (user auth, wishlists, order history, etc.) then Redux would make more sense. But for what we're building, Context is the right call.

## Handling Product Variants

The Fake Store API gives us basic product info but nothing about colors, sizes, or stock levels. I needed that for the assignment so I created a local metadata file that adds this extra data.

How it works:
- Fetch product from API
- Check if we have local metadata for it
- Merge them together
- Fall back gracefully if no metadata exists

Only products 1 and 2 have full metadata right now. In a real app this would come from the backend obviously, but this shows how you'd extend a third-party API when it doesn't give you everything you need.

## Why SCSS Modules

The assignment required SCSS modules so that's what I used. But honestly I would've picked them anyway over styled-components or Tailwind.

Benefits:
- Styles live in their own files (separation of concerns)
- Each component's styles are scoped automatically
- Can share variables across the whole app
- No runtime overhead like CSS-in-JS has
- Most devs already know Sass

I made a variables file with all the colors and spacing values. This keeps everything consistent without having to remember hex codes.

## Deep-Linkable Product URLs

Product detail URLs include the selected variant in query params:
`/product/1?color=Black&size=M`

This was a bit more work than just using component state, but it means you can share a link to a specific variant. Also the back button works correctly. I used React Router's `useSearchParams` hook for this.

The URL updates when you pick a different color or size, and if you refresh the page it remembers what you had selected.

## What I'd Do Differently With More Time

**TypeScript** - Would've used it if I had more time. The cart items especially would benefit from proper types. Right now you could accidentally pass the wrong shape and only find out at runtime.

**Better error handling** - Right now if the API fails you just get "Error: Failed to fetch products". Should have proper error boundaries and better messages.

**Loading states** - The loading text works but it's not great UX. Should use skeleton loaders.

**More product metadata** - Only 2 products have variants. Should either add it for all 20 or build better fallbacks.

**Image optimization** - All the images are full size. Should lazy load them and use WebP format.

**Tests** - Added some basic ones but could use more coverage, especially for edge cases.

The core functionality works well though. Just needs polish to be truly production-ready.
