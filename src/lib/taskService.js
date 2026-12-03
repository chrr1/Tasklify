import { INITIAL_TASKS } from '../data/todoData';
import { isSupabaseConfigured, supabase } from './supabase';

const TASKS_STORAGE_KEY = 'tasklify_personal_tasks_v1';
const DEMO_USER_KEY = 'tasklify_demo_user_v1';

function mapDbTaskToApp(row) {
  return {
    id: row.id,
    title: row.title,
    notes: row.notes || '',
    category: row.category,
    priority: row.priority,
    status: row.status,
    dueDate: row.due_date || '',
    pinned: Boolean(row.pinned),
  };
}

function mapAppTaskToDb(task, userId) {
  return {
    user_id: userId,
    title: task.title,
    notes: task.notes || '',
    category: task.category,
    priority: task.priority,
    status: task.status,
    due_date: task.dueDate || null,
    pinned: Boolean(task.pinned),
  };
}

export async function getInitialSession() {
  if (isSupabaseConfigured) {
    const { data } = await supabase.auth.getSession();
    return data.session?.user ?? null;
  }
  try {
    const saved = localStorage.getItem(DEMO_USER_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export async function signInWithEmail({ email, password }) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data.user;
  }

  const demoUser = {
    id: 'demo-user',
    email,
    user_metadata: { full_name: email.split('@')[0] || 'David' },
  };
  localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser));
  return demoUser;
}

export async function registerWithEmail({ fullName, email, password }) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });
    if (error) throw error;
    return {
      user: data.user,
      needsEmailConfirm: Boolean(data.user && !data.session),
    };
  }

  const demoUser = {
    id: 'demo-user',
    email,
    user_metadata: { full_name: fullName || 'David' },
  };
  localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser));
  return { user: demoUser, needsEmailConfirm: false };
}

export async function signInDemo() {
  const demoUser = {
    id: 'demo-user',
    email: 'david@tasklify.app',
    user_metadata: { full_name: 'David' },
  };
  localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser));
  return demoUser;
}

export async function signOutUser() {
  if (isSupabaseConfigured) {
    await supabase.auth.signOut();
  }
  localStorage.removeItem(DEMO_USER_KEY);
}

export async function fetchTasks(userId) {
  if (isSupabaseConfigured && userId && userId !== 'demo-user') {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return (data || []).map(mapDbTaskToApp);
  }

  try {
    const saved = localStorage.getItem(TASKS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage errors
  }
  return INITIAL_TASKS;
}

export function saveLocalTasks(tasks) {
  try {
    localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage errors
  }
}

export async function createTaskInDb(taskData, userId) {
  if (isSupabaseConfigured && userId && userId !== 'demo-user') {
    const resolvedUserId =
      userId || (await supabase.auth.getUser()).data.user?.id;
    const { data, error } = await supabase
      .from('tasks')
      .insert(mapAppTaskToDb(taskData, resolvedUserId))
      .select()
      .single();
    if (error) throw error;
    return mapDbTaskToApp(data);
  }
  return { ...taskData, id: `task-${Date.now()}` };
}

export async function updateTaskInDb(taskId, updates, userId) {
  if (isSupabaseConfigured && userId && userId !== 'demo-user') {
    const payload = {};
    if (updates.title !== undefined) payload.title = updates.title;
    if (updates.notes !== undefined) payload.notes = updates.notes;
    if (updates.category !== undefined) payload.category = updates.category;
    if (updates.priority !== undefined) payload.priority = updates.priority;
    if (updates.status !== undefined) payload.status = updates.status;
    if (updates.dueDate !== undefined) payload.due_date = updates.dueDate || null;
    if (updates.pinned !== undefined) payload.pinned = Boolean(updates.pinned);

    const { error } = await supabase
      .from('tasks')
      .update(payload)
      .eq('id', taskId);
    if (error) throw error;
  }
}

export async function deleteTaskInDb(taskId, userId) {
  if (isSupabaseConfigured && userId && userId !== 'demo-user') {
    const { error } = await supabase.from('tasks').delete().eq('id', taskId);
    if (error) throw error;
  }
}
