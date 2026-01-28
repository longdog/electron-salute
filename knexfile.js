import path from 'path'

export default {
  development: {
    client: 'better-sqlite3',
    connection: {
      filename: path.join(process.env.ELECTRON_USER_DATA || '.', 'app.db')
    },
    migrations: {
      directory: './src/db/migrations'
    },
    useNullAsDefault: true
  }
}
