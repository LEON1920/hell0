// storage.js - Handles all localStorage operations
(function (global) {
  const LS_KEY = 'foodtrack_data_v2'; // Standardized key for all pages

  // Dispatch a custom event so the current window knows data changed immediately
  function notifyListeners() {
    const event = new Event('foodtrackDataChanged');
    window.dispatchEvent(event);
  }

  function saveState(state) {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
      notifyListeners(); // Notify current window
    } catch (e) {
      console.error('Error saving state to localStorage:', e);
    }
  }

  function getState() {
    let state = null;
    try {
      const raw = localStorage.getItem(LS_KEY);
      state = raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.error('Invalid localStorage data. Resetting.', e);
      state = null;
    }

    if (!state) {
      state = {
        users: { 
          customers: [], 
          restaurants: [], 
          riders: [], 
          admins: [{ id: '001', name: 'Admin', password: '001', role: 'admin' }] 
        },
        orders: [],
        reviews: [],
        cart: { restaurantId: null, items: [] },
        currentUser: null
      };
      saveState(state);
    }
    
    // Ensure arrays exist if state was partial
    if (!state.orders) state.orders = [];
    if (!state.reviews) state.reviews = [];
    if (!state.users) state.users = { customers: [], restaurants: [], riders: [], admins: [] };
    if (!state.cart) state.cart = { restaurantId: null, items: [] };
    
    return state;
  }

  // Export functions to global scope
  global.getState = getState;
  global.setState = saveState; // Export saveState as setState

  global.getUsers = () => getState().users;
  global.setUsers = (u) => { 
    const s = getState(); 
    s.users = u; 
    saveState(s); 
  };

  global.getOrders = () => getState().orders;
  global.setOrders = (o) => { 
    const s = getState(); 
    s.orders = o; 
    saveState(s); 
  };

  global.getReviews = () => getState().reviews;
  global.setReviews = (r) => { 
    const s = getState(); 
    s.reviews = r; 
    saveState(s); 
  };

  global.getCart = () => getState().cart;
  global.setCart = (c) => { 
    const s = getState(); 
    s.cart = c; 
    saveState(s); 
  };

  global.getCurrentUser = () => getState().currentUser;
  global.setCurrentUser = (u) => { 
    const s = getState(); 
    s.currentUser = u; 
    saveState(s); 
  };

})(window);