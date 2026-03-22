import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config({ path: path.resolve(__dirname, '.env') })

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceRoleKey) {
    console.error("❌ Missing VITE_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env file.")
    console.log("Please add your SUPABASE_SERVICE_ROLE_KEY to your .env file.")
    console.log("You can find it in your Supabase Dashboard -> Project Settings -> API.")
    process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
})

async function deleteAllData() {
    console.log("🚀 Starting to delete all users and profiles...")
    try {
        // 1. Delete all profiles first to avoid foreign key constraints
        // This assumes you have a public.profiles table
        console.log("Deleting all records from public.profiles...")
        const { error: profileError } = await supabase
            .from('profiles')
            .delete()
            .neq('id', '00000000-0000-0000-0000-000000000000') // A trick to delete all rows

        if (profileError) {
            console.log('⚠️ Note on profiles deletion:', profileError.message)
        } else {
            console.log('✅ Cleared profiles table.')
        }

        // 2. Get all users from auth.users
        const { data: { users }, error: listError } = await supabase.auth.admin.listUsers()

        if (listError) {
            throw listError
        }

        if (!users || users.length === 0) {
            console.log("No users found to delete in auth.users.")
            return
        }

        console.log(`Found ${users.length} users in auth.users. Deleting...`)

        // 3. Delete each user
        let deletedCount = 0
        for (const user of users) {
            const { error: deleteError } = await supabase.auth.admin.deleteUser(user.id)
            if (deleteError) {
                console.error(`❌ Error deleting user ${user.id}:`, deleteError.message)
            } else {
                deletedCount++
            }
        }

        console.log(`✅ Deleted ${deletedCount} users from auth.users.`)
        console.log("🎉 Finished deleting users and profiles.")
    } catch (error) {
        console.error("❌ Error:", error.message)
    }
}

deleteAllData()
