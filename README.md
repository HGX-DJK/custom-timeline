# Custom Timeline

A customizable, interactive timeline component with playback support.

## Installation

```bash
npm install custom-timeline
```

## Usage

### Script Tag
```html
<script src="custom-timeline/dist/index.js"></script>
<script>
  const timeline = init({
    container: document.body,
    data: [
      { title: 'Event 1', date: '2024-01-01', color: '#667eea' },
      { title: 'Event 2', date: '2024-02-01', color: '#764ba2' }
    ]
  })
</script>
```

### ES Module Import
```js
import init from 'custom-timeline'

const timeline = init({
  data: [...]
})
```

## Features

- **Play/Pause Control** - Auto-play through timeline nodes
- **Keyboard Shortcuts** - Space (play/pause), Arrow keys (prev/next)
- **Sequential Animation** - Nodes light up one by one
- **Auto-scroll** - Timeline scrolls to keep current node in view
- **Progress Bar** - Visual progress indicator
- **Click Navigation** - Click any node to jump to it

## Options

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| container | HTMLElement | document.body | Container element |
| data | Array | [] | Timeline data items |
| width | number | 800 | Timeline width |
| height | number | 400 | Timeline height |
| backgroundColor | string | #1a1a2e | Background color |
| interval | number | 1500 | Auto-play interval (ms) |
| autoScroll | boolean | true | Auto-scroll to current node |

## Data Item Properties

| Property | Type | Description |
|----------|------|-------------|
| title | string | Event title |
| date | string | Event date |
| description | string | Event description (optional) |
| color | string | Node highlight color (optional) |

## API Methods

| Method | Description |
|--------|-------------|
| play() | Start auto-play |
| pause() | Pause playback |
| togglePlay() | Toggle play/pause |
| next() | Go to next node |
| prev() | Go to previous node |
| goTo(index) | Jump to specific node |
| destroy() | Remove timeline from DOM |

## Publishing to npm

```bash
cd custom-timeline
npm login
npm publish
```