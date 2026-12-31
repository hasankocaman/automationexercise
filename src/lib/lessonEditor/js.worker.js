import { executeJs } from './execute.js'
import { serve } from './serve.js'

serve(async () => ({ code }) => executeJs(code))
