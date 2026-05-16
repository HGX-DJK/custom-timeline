(function(global) {
  function init(options = {}) {
  const {
    container = document.body,
    data = [],
    width = 800,
    backgroundColor = '#ffffff',
    interval = 2000,
    autoScroll = false
  } = options

  let currentIndex = 0
  let isPlaying = false
  let timer = null
  const nodes = []
  let isDragging = false

  const wrapper = document.createElement('div')
  wrapper.className = 'custom-timeline-wrapper'
  wrapper.style.cssText = `
    width: ${width}px;
    max-width: 100%;
    background: ${backgroundColor};
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    border-radius: 8px;
    padding: 24px;
    box-sizing: border-box;
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  `

  const controlsBar = document.createElement('div')
  controlsBar.style.cssText = `
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 24px;
  `

  const btn = (icon, handler, title) => {
    const b = document.createElement('button')
    b.innerHTML = icon
    b.style.cssText = `
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: none;
      color: #666;
      font-size: 14px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      background: #f5f5f5;
    `
    b.onmouseover = () => b.style.background = '#e8e8e8'
    b.onmouseout = () => b.style.background = '#f5f5f5'
    b.onclick = handler
    b.title = title
    return b
  }

  const playBtn = btn('▶', () => togglePlay(), 'Play/Pause (Space)')

  const prevBtn = btn('◀', () => goToNode(currentIndex - 1), 'Previous (Left)')
  const nextBtn = btn('▶', () => goToNode(currentIndex + 1), 'Next (Right)')

  const timeDisplay = document.createElement('div')
  timeDisplay.style.cssText = `
    flex: 1;
    font-size: 14px;
    color: #333;
    font-weight: 500;
    min-width: 120px;
  `

  controlsBar.appendChild(prevBtn)
  controlsBar.appendChild(playBtn)
  controlsBar.appendChild(nextBtn)
  controlsBar.appendChild(timeDisplay)

  const timelineArea = document.createElement('div')
  timelineArea.style.cssText = `
    position: relative;
    padding: 20px 0;
  `

  const mainLine = document.createElement('div')
  mainLine.style.cssText = `
    position: absolute;
    top: 20px;
    left: 0;
    right: 0;
    height: 2px;
    background: #e0e0e0;
    border-radius: 1px;
  `

  const progressFill = document.createElement('div')
  progressFill.style.cssText = `
    position: absolute;
    top: 20px;
    left: 0;
    width: 0%;
    height: 2px;
    background: #4a90d9;
    border-radius: 1px;
    transition: width 0.3s ease;
  `

  const nodesContainer = document.createElement('div')
  nodesContainer.style.cssText = `
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  `

  const scaleContainer = document.createElement('div')
  scaleContainer.style.cssText = `
    position: relative;
    display: flex;
    justify-content: space-between;
    margin-top: 8px;
  `

  data.forEach((item, index) => {
    const nodeObj = createNode(item, index)
    nodesContainer.appendChild(nodeObj.node)
    nodes.push(nodeObj)

    const scaleItem = document.createElement('div')
    scaleItem.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 60px;
    `

    const scaleDate = document.createElement('div')
    scaleDate.style.cssText = `
      font-size: 11px;
      color: #999;
      text-align: center;
      white-space: nowrap;
    `
    scaleDate.textContent = item.date || ''

    scaleItem.appendChild(scaleDate)
    scaleContainer.appendChild(scaleItem)
  })

  timelineArea.appendChild(mainLine)
  timelineArea.appendChild(progressFill)
  timelineArea.appendChild(nodesContainer)
  timelineArea.appendChild(scaleContainer)

  wrapper.appendChild(controlsBar)
  wrapper.appendChild(timelineArea)
  container.appendChild(wrapper)

  const sliderHandle = document.createElement('div')
  sliderHandle.style.cssText = `
    position: absolute;
    top: 16px;
    left: 0%;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #4a90d9;
    cursor: pointer;
    transform: translateX(-50%);
    transition: left 0.1s linear;
    z-index: 10;
    box-shadow: 0 1px 3px rgba(74, 144, 217, 0.4);
  `

  timelineArea.appendChild(sliderHandle)

  function createNode(item, index) {
    const node = document.createElement('div')
    node.style.cssText = `
      display: flex;
      flex-direction: column;
      align-items: center;
      cursor: pointer;
      z-index: 2;
    `

    const dot = document.createElement('div')
    dot.style.cssText = `
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #ccc;
      border: 2px solid ${backgroundColor};
      box-shadow: 0 0 0 2px #e0e0e0;
      transition: all 0.2s ease;
    `

    const title = document.createElement('div')
    title.style.cssText = `
      font-size: 12px;
      color: #666;
      margin-top: 8px;
      text-align: center;
      white-space: nowrap;
      transition: color 0.2s ease;
    `
    title.textContent = item.title || ''

    node.appendChild(dot)
    node.appendChild(title)

    node.onclick = () => goToNode(index)

    return { node, dot, title, item }
  }

  function updateTimeDisplay() {
    const item = data[currentIndex]
    if (item) {
      timeDisplay.textContent = `${item.date || ''} ${item.title || ''}`
    }
  }

  function highlightNode(index, silent = false) {
    const percent = data.length > 1 ? (index / (data.length - 1)) * 100 : 0

    sliderHandle.style.left = `${percent}%`
    progressFill.style.width = `${percent}%`

    nodes.forEach((n, i) => {
      const isActive = i === index
      const isPast = i < index

      n.dot.style.cssText = `
        width: ${isActive ? 14 : 12}px;
        height: ${isActive ? 14 : 12}px;
        border-radius: 50%;
        background: ${isActive ? (n.item.color || '#4a90d9') : isPast ? (n.item.color || '#4a90d9') : '#ccc'};
        border: 2px solid ${backgroundColor};
        box-shadow: ${isActive ? `0 0 0 3px ${n.item.color || '#4a90d9'}40` : '0 0 0 2px #e0e0e0'};
        transition: all 0.2s ease;
      `

      n.title.style.color = isActive ? '#333' : isPast ? '#888' : '#999'
      n.title.style.fontWeight = isActive ? '600' : '400'
    })

    currentIndex = index
    updateTimeDisplay()
  }

  function goToNode(index) {
    if (index < 0 || index >= data.length) return
    if (isPlaying) pause()
    highlightNode(index, true)
  }

  function togglePlay() {
    isPlaying ? pause() : play()
  }

  function play() {
    if (isPlaying) return
    if (currentIndex >= data.length - 1) currentIndex = -1
    isPlaying = true
    playBtn.innerHTML = '⏸'
    autoPlay()
  }

  function pause() {
    isPlaying = false
    playBtn.innerHTML = '▶'
    if (timer) {
      clearTimeout(timer)
      timer = null
    }
  }

  function autoPlay() {
    if (!isPlaying) return
    timer = setTimeout(() => {
      if (currentIndex < data.length - 1) {
        highlightNode(currentIndex + 1, true)
        autoPlay()
      } else {
        pause()
        currentIndex = -1
      }
    }, interval)
  }

  function getIndexFromPosition(clientX) {
    const rect = timelineArea.getBoundingClientRect()
    const x = clientX - rect.left
    const percent = Math.max(0, Math.min(1, x / rect.width))
    return Math.round(percent * (data.length - 1))
  }

  function handleDragStart(e) {
    isDragging = true
    sliderHandle.style.cursor = 'grabbing'
    pause()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    goToNode(getIndexFromPosition(clientX))
  }

  function handleDragMove(e) {
    if (!isDragging) return
    e.preventDefault()
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    goToNode(getIndexFromPosition(clientX))
  }

  function handleDragEnd() {
    isDragging = false
    sliderHandle.style.cursor = 'pointer'
  }

  sliderHandle.addEventListener('mousedown', handleDragStart)
  sliderHandle.addEventListener('touchstart', handleDragStart, { passive: false })
  document.addEventListener('mousemove', handleDragMove)
  document.addEventListener('touchmove', handleDragMove, { passive: false })
  document.addEventListener('mouseup', handleDragEnd)
  document.addEventListener('touchend', handleDragEnd)

  function handleKeydown(e) {
    if (e.code === 'Space') {
      e.preventDefault()
      togglePlay()
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault()
      goToNode(Math.max(0, currentIndex - 1))
    } else if (e.code === 'ArrowRight') {
      e.preventDefault()
      goToNode(Math.min(data.length - 1, currentIndex + 1))
    }
  }

  document.addEventListener('keydown', handleKeydown)

  highlightNode(0)

  return {
    container: wrapper,
    play,
    pause,
    togglePlay,
    goTo: goToNode,
    destroy: () => {
      pause()
      document.removeEventListener('keydown', handleKeydown)
      document.removeEventListener('mousemove', handleDragMove)
      document.removeEventListener('mouseup', handleDragEnd)
      if (wrapper.parentNode) wrapper.parentNode.removeChild(wrapper)
    }
  }
}
  global.init = init
})(typeof window !== 'undefined' ? window : this);