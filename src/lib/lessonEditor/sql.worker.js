import initSqlJs from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url'
import { executeSql } from './execute.js'
import { serve } from './serve.js'

serve(async () => {
    const SQL = await initSqlJs({ locateFile: () => wasmUrl })
    return ({ code, schema }) => executeSql(SQL, code, schema)
})
