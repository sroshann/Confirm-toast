# roshan-confirm-toast

A lightweight React confirmation toast component with **Confirm** and **Cancel** actions, animated with Framer Motion and styled with Tailwind CSS.

## Installation

```bash
npm install roshan-confirm-toast framer-motion
```

### Peer Dependencies

Make sure your project has:

- `react` (`>= 17`)
- `framer-motion` (`^14.14.0`)

## Styling Setup

Import the prebuilt stylesheet once in your app's entry point (e.g. `main.jsx` or `App.jsx`):

```js
import 'roshan-confirm-toast/styles.css'
```

> **Note for Tailwind CSS v4 users:** If your project already uses Tailwind CSS, you can either import `roshan-confirm-toast/styles.css` (which excludes Tailwind Preflight so it won't override your base styles) or add `@source "../node_modules/roshan-confirm-toast/dist";` to your CSS file.

## Usage

```jsx
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Confirm } from 'roshan-confirm-toast'
import 'roshan-confirm-toast/styles.css'

function App() {
  const [showConfirm, setShowConfirm] = useState(false)

  const handleDelete = (itemId) => {
    console.log('Deleted item:', itemId)
  }

  return (
    <div style={{ position: 'relative', minHeight: '100vh' }}>
      <button onClick={() => setShowConfirm(true)}>Delete Item</button>

      <AnimatePresence>
        {showConfirm && (
          <Confirm
            description="Are you sure you want to delete this item?"
            execution={handleDelete}
            params="item-123"
            final={setShowConfirm}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
```

## Props

| Prop | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `description` | `string` | Yes | Text displayed inside the confirmation toast. |
| `execution` | `(params: any) => void` | Yes | Callback invoked with `params` when **Confirm** is clicked. |
| `params` | `any` | No | Argument passed to `execution` on confirmation. |
| `final` | `(open: boolean) => void` | Yes | Callback invoked with `false` after either **Confirm** or **Cancel** is clicked (typically a React state setter to close the toast). |

## Scripts

```bash
# Build CJS, ESM, and Tailwind CSS bundles
npm run build

# Run unit tests
npm test
```

## License

ISC © Shamil Roshan N
