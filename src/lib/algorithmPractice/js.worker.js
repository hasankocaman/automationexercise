import { findSyntaxError, runJsTest } from './jsRuntime.js'
import { runCases } from './runCases.js'

const post = self.postMessage.bind(self)

self.onmessage = ({ data }) => {
    if (data?.type === 'run') runCases(data, { findSyntaxError, runTest: runJsTest }, post)
}
post({ type: 'ready' })
