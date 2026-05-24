const NEWS_KEY = 'radionews';
const PODCASTS_KEY = 'radiopodcasts';
const USERS_KEY = 'users';

export const initData = () => {
  if (!localStorage.getItem(NEWS_KEY)) {
    localStorage.setItem(NEWS_KEY, JSON.stringify([
      { id: '1', title: 'الرياضة العنيفة: بين القوة البدنية والمخاطر الصحية', category: 'رياضية', content: 'تفاصيل المقال...', image: 'https://via.placeholder.com/300x200?text=Sports', date: new Date().toISOString(), author: 'admin' }
    ]));
  }
  if (!localStorage.getItem(PODCASTS_KEY)) {
    localStorage.setItem(PODCASTS_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify([
      { id: 'admin1', email: 'admin@radionas.com', password: 'admin123', role: 'admin', name: 'مدير النظام' },
      { id: 'editor1', email: 'editor@radionas.com', password: 'editor123', role: 'editor', name: 'محرر أول' }
    ]));
  }
};

export const getNews = () => JSON.parse(localStorage.getItem(NEWS_KEY)) || [];
export const addNews = (news) => {
  const list = getNews();
  list.push({ ...news, id: Date.now().toString() });
  localStorage.setItem(NEWS_KEY, JSON.stringify(list));
};
export const updateNews = (id, updated) => {
  let list = getNews();
  list = list.map(n => n.id === id ? { ...n, ...updated } : n);
  localStorage.setItem(NEWS_KEY, JSON.stringify(list));
};
export const deleteNews = (id) => {
  let list = getNews();
  list = list.filter(n => n.id !== id);
  localStorage.setItem(NEWS_KEY, JSON.stringify(list));
};

export const getPodcasts = () => JSON.parse(localStorage.getItem(PODCASTS_KEY)) || [];
export const addPodcast = (podcast) => {
  const list = getPodcasts();
  list.push({ ...podcast, id: Date.now().toString(), date: new Date().toISOString() });
  localStorage.setItem(PODCASTS_KEY, JSON.stringify(list));
};
export const deletePodcast = (id) => {
  let list = getPodcasts();
  list = list.filter(p => p.id !== id);
  localStorage.setItem(PODCASTS_KEY, JSON.stringify(list));
};

export const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY)) || [];
export const addUser = (user) => {
  const users = getUsers();
  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};
export const deleteUser = (id) => {
  let users = getUsers();
  users = users.filter(u => u.id !== id);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};