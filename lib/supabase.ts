import { createClient } from '@supabase/supabase-js';

export interface Post {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  category: string;
  read_time: number;
  published: boolean;
  created_at: string;
  image_url: string;
  tags: string[];
}

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const rawKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Lazy initialization of Supabase Client to avoid crashes on startup
let supabase: ReturnType<typeof createClient> | null = null;

export function getSupabaseClient() {
  const cleanUrl = rawUrl.trim().replace(/^['"]|['"]$/g, '');
  const cleanKey = rawKey.trim().replace(/^['"]|['"]$/g, '');

  if (!cleanUrl || !cleanKey) {
    return null;
  }

  if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
    return null;
  }

  if (!supabase) {
    try {
      supabase = createClient(cleanUrl, cleanKey);
    } catch (err) {
      console.error('Error creating Supabase client:', err);
      return null;
    }
  }
  return supabase;
}

export function isSupabaseConnected(): boolean {
  return getSupabaseClient() !== null;
}

// Default initial posts in case database/localStorage is empty
const defaultPosts: Post[] = [
  {
    id: 'red-sea-corals-1',
    title: 'The Unprecedented Resilience of Red Sea Coral Reefs',
    excerpt: 'While global reefs struggle with warming waters, the corals of the northern Red Sea exhibit an extraordinary thermal tolerance that could save our oceans.',
    content: `## A Natural Sanctuary in a Warming World

Recent marine biological surveys have confirmed a phenomenon that has fascinated oceanographers for years: the unique thermal resilience of the corals in the northern Red Sea. While mass bleaching events devastate the Great Barrier Reef and the Caribbean, Red Sea corals—especially those in the Gulf of Aqaba—remain vibrant, colorful, and evolutionary robust.

### Why Are Red Sea Corals So Robust?

Scientists trace this superpower back to the last glacial period. Around 20,000 years ago, the Red Sea was practically dried or highly salinated. As waters rose and connectivity returned, corals entered the southern gate (the Bab-el-Mandeb) where they had to pass through a literal thermal barrier. 

Only the corals that survived extreme temperatures (up to 34°C / 93°F) successfully migrated north. Thus, they were naturally selected for warm temperatures, even though the northern waters are now cooler (around 22°C to 28°C). This historical bottleneck created a species cache with a "thermal cushion" of almost 5 degrees Celsius!

### Implications for Global Conservation

Understanding how these corals survive could unlock global reef preservation techniques:

1. **Genetic Mapping:** Researchers are sequencing the genomes of *Stylophora pistillata* and *Porites lutea* to identify thermal regulation genes.
2. **Super-Coral Seedlings:** Coral farms along the Red Sea coast are breeding resilient strains to potentially seed struggling reefs elsewhere.
3. **Protected Marine Corridors:** This makes the Red Sea one of the most critical marine sanctuaries on the planet, requiring immediate international protection.

As temperature pressures rise, the Red Sea acts not just as a regional treasure, but as one of humanity's last hopes for underwater biodiversity.`,
    category: 'Marine Ecology',
    read_time: 4,
    published: true,
    created_at: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(), // 12 hours ago
    image_url: 'https://picsum.photos/seed/corals/800/500',
    tags: ['Coral Reefs', 'Marine Science', 'Climate Change', 'Ecology']
  },
  {
    id: 'maritime-shipping-2',
    title: 'Navigating Currents: The Modern Logistics of Bab-el-Mandeb',
    excerpt: 'An inside look into one of the world\'s most vital maritime choke points, charting the trade flows, safety challenges, and regional stability in Red Sea shipping.',
    content: `## The Strategic Heartbeat of Global Trade

The Bab-el-Mandeb Strait—literally meaning the "Gate of Grief" in Arabic—is a narrow channel located between Yemen on the Arabian Peninsula, and Djibouti and Eritrea in the Horn of Africa. Measuring just 26 kilometers (16 miles) wide at its narrowest point, this strait connects the Red Sea to the Gulf of Aden and the Indian Ocean.

Every year, over 20,000 commercial vessels pass through these waters, carrying roughly 10% of global seaborne oil and petro-products, alongside billions of dollars in dry goods.

### The Physics of Navigation

Ships passing through must navigate a bifurcated pathway divided by the volcanic island of Perim:
- **The Eastern Channel:** known as the Bab Iskender, is roughly 3 kilometers wide and heavily shoaled.
- **The Western Channel:** is the deeper, primary shipping corridor (20 kilometers wide, up to 310 meters deep).

The hydrodynamic currents inside the strait are complex. During winter months, an inflow of warm, less-saline surface water rushes northwestward into the Red Sea. In the summer, the pattern reverses: cool, high-saline deep currents push southeastward, testing the steering capability and ballast ratios of colossal container ships.

### A Pivot Point for Future Trade Routes

Despite geopolitical tensions, the strait remains irreplaceable. Modern logistics companies are investing heavily in satellite tracking, tugboat rescue fleets in Djibouti, and route optimization systems to safeguard shipping interests, proving that the Red Sea continues to be the absolute vital artery of modern civilization.`,
    category: 'Maritime Trade',
    read_time: 5,
    published: true,
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3 days ago
    image_url: 'https://picsum.photos/seed/shipping/800/500',
    tags: ['Shipping', 'Logistics', 'Bab-el-Mandeb', 'Suez Canal']
  },
  {
    id: 'red-sea-tourism-3',
    title: 'The Rise of Sustainable Eco-Tourism along the Red Sea Coastline',
    excerpt: 'As luxury destinations develop, major initiatives are prioritizing marine-first design principles, setting a global standard for ultra-luxury, low-impact tourism.',
    content: `## Designing Tourism around the Reef, Not Reefs around Tourism

For decades, coastal tourism meant massive concrete resorts, dredging of seagrass beds, and artificial white sand beaches. Today, a critical paradigm shift is unfolding along the Red Sea. Developers and ecologists are collaborating to establish the Red Sea Project—a colossal archipelago development powered 100% by renewable energy, targeting zero-plastic and 100% carbon-neutral operations.

### Marine-First Architecture

Conventional luxury builds on the edge of the beach. Eco-tourism architecture in the Red Sea uses complex offshore staging:
- **Overwater Villas on Stilts:** Placed precisely using marine biome map overlays, ensuring zero shadow-casting over sensitive corals.
- **Lightwave Minimization:** Outdoor lighting is calibrated to specific wavelengths that do not disrupt the nocturnal feeding habits of marine organisms or disorient nesting green turtles on the beaches.
- **Dune and Seagrass Rehabilitation:** Protecting natural sand barriers rather than replacing them with concrete sea-walls, allowing natural storm barrier mechanics to persist.

### Zero Discharge and Self-Sustenance

One of the largest challenges is desalination. Standard seawater desalination returns hyper-saline brine to the ocean, which can suffocating shallow-water ecosystems.

To resolve this, Red Sea developments utilize innovative **zero-brine-discharge** systems. Brine is captured, concentrated, and converted into industrial salt or used in salt-marsh aquaculture, creating a fully circular waste loop.

By prioritizing scientific integrity over immediate density, the Red Sea is proving that luxury and conservation can exist in a highly beneficial, symbiotic relationship.`,
    category: 'Sustainable Tourism',
    read_time: 3,
    published: true,
    created_at: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7 days ago
    image_url: 'https://picsum.photos/seed/ecoforest/800/500',
    tags: ['Tourism', 'Eco-friendly', 'Sustainability', 'Architecture']
  }
];

// LocalStorage helpers for fully functional preview mode
function getLocalPosts(): Post[] {
  if (typeof window === 'undefined') return defaultPosts;
  const stored = localStorage.getItem('red_sea_posts');
  if (!stored) {
    localStorage.setItem('red_sea_posts', JSON.stringify(defaultPosts));
    return defaultPosts;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return defaultPosts;
  }
}

function saveLocalPosts(posts: Post[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('red_sea_posts', JSON.stringify(posts));
  }
}

// Seed helper function to push news dispatches into live database table
export async function seedPosts(): Promise<Post[]> {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error('Supabase client is not connected. Configure your environment variables.');
  }

  const inserted: Post[] = [];
  for (const item of defaultPosts) {
    try {
      const { data: existing, error: checkError } = await (client.from('posts') as any)
        .select('id')
        .eq('id', item.id)
        .maybeSingle();

      if (checkError) {
        console.warn('Check existing post error (safe to ignore if table is freshly created):', checkError.message);
      }

      if (!existing) {
        const { data, error } = await (client.from('posts') as any)
          .insert(item)
          .select()
          .maybeSingle();
        if (error) {
          throw new Error('Insert failed for ' + item.title + ': ' + error.message);
        }
        if (data) inserted.push(data as Post);
      } else {
        const { data, error } = await (client.from('posts') as any)
          .update(item)
          .eq('id', item.id)
          .select()
          .maybeSingle();
        if (error) {
          throw new Error('Update failed for ' + item.title + ': ' + error.message);
        }
        if (data) inserted.push(data as Post);
      }
    } catch (err: any) {
      console.error('Exception while seeding item:', err);
      // Fallback: try simple non-interactive insert in case structure is strict
      const { data, error } = await (client.from('posts') as any)
        .upsert(item)
        .select()
        .maybeSingle();
      if (!error && data) {
        inserted.push(data as Post);
      } else if (error) {
        throw new Error('Fallback upsert failed: ' + error.message);
      }
    }
  }
  return inserted;
}

// Database Layer wrapper
export async function getPosts(): Promise<Post[]> {
  const client = getSupabaseClient();
  if (!client) {
    // Fallback to local storage in preview mode
    return getLocalPosts().sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }

  try {
    const { data, error } = await (client.from('posts') as any)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetch failed, using localStorage fallback:', error.message);
      return getLocalPosts().sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
    }

    if (!data || data.length === 0) {
      // Seed Supabase with defaults if empty
      for (const item of defaultPosts) {
        await (client.from('posts') as any).insert(item);
      }
      return defaultPosts;
    }

    return data as Post[];
  } catch (err) {
    console.error('Supabase query exception, using fallback:', err);
    return getLocalPosts().sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }
}

export async function createPost(post: Omit<Post, 'id' | 'created_at'>): Promise<Post> {
  const newPost: Post = {
    ...post,
    id: 'post-' + Math.random().toString(36).substr(2, 9),
    created_at: new Date().toISOString()
  };

  const client = getSupabaseClient();
  if (!client) {
    const local = getLocalPosts();
    local.push(newPost);
    saveLocalPosts(local);
    return newPost;
  }

  try {
    const { data, error } = await (client.from('posts') as any)
      .insert(newPost)
      .select()
      .single();

    if (error) {
      console.warn('Supabase insert failed, using fallback:', error.message);
      const local = getLocalPosts();
      local.push(newPost);
      saveLocalPosts(local);
      return newPost;
    }

    return data as Post;
  } catch (err) {
    console.error('Supabase insert exception, using fallback:', err);
    const local = getLocalPosts();
    local.push(newPost);
    saveLocalPosts(local);
    return newPost;
  }
}

export async function updatePost(id: string, postUpdate: Partial<Omit<Post, 'id' | 'created_at'>>): Promise<Post> {
  const client = getSupabaseClient();
  if (!client) {
    const local = getLocalPosts();
    const index = local.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Post not found');
    const updated = { ...local[index], ...postUpdate };
    local[index] = updated;
    saveLocalPosts(local);
    return updated;
  }

  try {
    const { data, error } = await (client.from('posts') as any)
      .update(postUpdate)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      console.warn('Supabase update failed, using fallback:', error.message);
      const local = getLocalPosts();
      const index = local.findIndex(p => p.id === id);
      if (index === -1) throw new Error('Post not found');
      const updated = { ...local[index], ...postUpdate };
      local[index] = updated;
      saveLocalPosts(local);
      return updated;
    }

    return data as Post;
  } catch (err) {
    console.error('Supabase update exception, using fallback:', err);
    const local = getLocalPosts();
    const index = local.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Post not found');
    const updated = { ...local[index], ...postUpdate };
    local[index] = updated;
    saveLocalPosts(local);
    return updated;
  }
}

export async function deletePost(id: string): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client) {
    const local = getLocalPosts();
    const filtered = local.filter(p => p.id !== id);
    saveLocalPosts(filtered);
    return true;
  }

  try {
    const { error } = await (client.from('posts') as any)
      .delete()
      .eq('id', id);

    if (error) {
      console.warn('Supabase delete failed, using fallback:', error.message);
      const local = getLocalPosts();
      const filtered = local.filter(p => p.id !== id);
      saveLocalPosts(filtered);
      return true;
    }

    return true;
  } catch (err) {
    console.error('Supabase delete exception, using fallback:', err);
    const local = getLocalPosts();
    const filtered = local.filter(p => p.id !== id);
    saveLocalPosts(filtered);
    return true;
  }
}

export interface UserData {
  id: string;
  username: string;
  email: string;
  password_hash: string;
  role: 'reader' | 'admin';
  created_at: string;
}

function getLocalUsers(): UserData[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem('red_sea_users');
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

function saveLocalUsers(users: UserData[]) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('red_sea_users', JSON.stringify(users));
  }
}

export async function registerSupabaseUser(
  username: string,
  email: string,
  password_hash: string,
  role: 'reader' | 'admin' = 'reader'
): Promise<{ success: boolean; error?: string; user?: UserData }> {
  const newUser: UserData = {
    id: 'user-' + Math.random().toString(36).substr(2, 9),
    username,
    email,
    password_hash,
    role,
    created_at: new Date().toISOString()
  };

  const client = getSupabaseClient();
  if (!client) {
    // Fallback to local storage
    const local = getLocalUsers();
    if (local.some(u => u.username.toLowerCase() === username.toLowerCase())) {
      return { success: false, error: 'Username already exists locally.' };
    }
    if (local.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: 'Email already exists locally.' };
    }
    local.push(newUser);
    saveLocalUsers(local);
    return { success: true, user: newUser };
  }

  try {
    const { data, error } = await (client.from('users') as any)
      .insert(newUser)
      .select()
      .single();

    if (error) {
      console.warn('Supabase register failed, attempting fallback:', error.message);
      const local = getLocalUsers();
      if (local.some(u => u.username.toLowerCase() === username.toLowerCase())) {
        return { success: false, error: 'Username already exists' };
      }
      if (local.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        return { success: false, error: 'Email already exists' };
      }
      local.push(newUser);
      saveLocalUsers(local);
      return { 
        success: true, 
        user: newUser, 
        error: 'Saved locally as users table is not yet created in Supabase. Paste SQL script below to enable cloud storage.' 
      };
    }

    return { success: true, user: data as UserData };
  } catch (err: any) {
    console.error('Supabase register exception, falling back:', err);
    const local = getLocalUsers();
    local.push(newUser);
    saveLocalUsers(local);
    return { 
      success: true, 
      user: newUser, 
      error: 'Saved locally due to database exception: ' + err.message 
    };
  }
}

export async function loginSupabaseUser(
  emailOrUsername: string,
  password_hash: string
): Promise<{ success: boolean; error?: string; user?: UserData }> {
  const client = getSupabaseClient();
  
  if (client) {
    try {
      const isEmail = emailOrUsername.includes('@');
      const queryField = isEmail ? 'email' : 'username';
      
      const { data, error } = await (client.from('users') as any)
        .select('*')
        .eq(queryField, emailOrUsername)
        .maybeSingle();

      if (!error && data) {
        if (data.password_hash === password_hash) {
          return { success: true, user: data as UserData };
        } else {
          return { success: false, error: 'Incorrect password.' };
        }
      }
      
      if (error) {
        console.warn('Supabase query error during login, searching fallback:', error.message);
      }
    } catch (err) {
      console.error('Supabase login exception, checking fallback:', err);
    }
  }

  // Fallback to local storage
  const local = getLocalUsers();
  const matched = local.find(u => 
    u.username.toLowerCase() === emailOrUsername.toLowerCase() || 
    u.email.toLowerCase() === emailOrUsername.toLowerCase()
  );

  if (matched) {
    if (matched.password_hash === password_hash) {
      return { success: true, user: matched };
    } else {
      return { success: false, error: 'Incorrect password or key.' };
    }
  }

  // Default admin fallback accounts
  if (emailOrUsername.toLowerCase() === 'admin' && password_hash === 'admin123') {
    const adminUser: UserData = {
      id: 'admin-default',
      username: 'admin',
      email: 'admin@redseafocus.org',
      password_hash: 'admin123',
      role: 'admin',
      created_at: new Date().toISOString()
    };
    return { success: true, user: adminUser };
  }

  return { success: false, error: 'User account not found.' };
}

