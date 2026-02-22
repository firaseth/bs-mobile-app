import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  Image,
  SafeAreaView,
  StatusBar,
  FlatList,
  Dimensions,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

export default function BSMobileApp() {
  // Core State
  const [userMode, setUserMode] = useState(null);
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  
  // UI State
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  // Data State
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [userLocation, setUserLocation] = useState({ 
    lat: 40.7128, 
    lng: -74.0060, 
    address: 'New York, NY' 
  });
  
  const [userData] = useState({
    name: 'Alex Morgan',
    email: 'alex@bs.com',
    phone: '+1 (555) 123-4567',
    avatar: 'A'
  });
  
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New Order', message: 'ORD-1847 from Sarah Johnson', time: '5m', read: false },
    { id: 2, title: 'Low Stock', message: 'Messenger Bag - 23 units left', time: '1h', read: false },
    { id: 3, title: 'Payment', message: '$348 deposited', time: '3h', read: true },
    { id: 4, title: 'Review', message: '5★ on Headphones', time: '5h', read: true }
  ]);

  const products = [
    { id: 1, name: 'Premium Wireless Headphones', price: 299, category: 'Electronics', stock: 45, image: '🎧', seller: 'TechVibe', rating: 4.8, reviews: 234, desc: 'Noise-canceling, 30hr battery' },
    { id: 2, name: 'Organic Coffee Beans', price: 24, category: 'Food & Beverage', stock: 120, image: '☕', seller: 'Bean & Brew', rating: 4.9, reviews: 567, desc: 'Premium arabica beans' },
    { id: 3, name: 'Leather Messenger Bag', price: 189, category: 'Fashion', stock: 23, image: '💼', seller: 'Artisan Leather', rating: 4.7, reviews: 189, desc: 'Handcrafted genuine leather' },
    { id: 4, name: 'Smart Fitness Watch', price: 349, category: 'Electronics', stock: 67, image: '⌚', seller: 'FitTech Plus', rating: 4.6, reviews: 456, desc: 'Advanced health tracking' },
    { id: 5, name: 'Candles Set', price: 45, category: 'Home & Living', stock: 89, image: '🕯️', seller: 'Cozy Home', rating: 4.9, reviews: 123, desc: 'Natural soy wax' },
    { id: 6, name: 'Yoga Mat', price: 79, category: 'Sports', stock: 34, image: '🧘', seller: 'Active Life', rating: 4.8, reviews: 345, desc: 'Eco-friendly non-slip' },
    { id: 7, name: 'Bluetooth Speaker', price: 129, category: 'Electronics', stock: 56, image: '🔊', seller: 'TechVibe', rating: 4.7, reviews: 289, desc: 'Waterproof 360° sound' },
    { id: 8, name: 'Water Bottle', price: 35, category: 'Sports', stock: 145, image: '🍶', seller: 'Active Life', rating: 4.9, reviews: 678, desc: 'Insulated stainless steel' }
  ];

  const orders = [
    { id: 'ORD-1847', customer: 'Sarah Johnson', items: 2, total: 348, status: 'delivered', time: '2h ago', location: 'Downtown', date: 'Feb 12' },
    { id: 'ORD-1846', customer: 'Mike Chen', items: 1, total: 189, status: 'in-transit', time: '5h ago', location: 'Midtown', date: 'Feb 12' },
    { id: 'ORD-1845', customer: 'Emily Davis', items: 3, total: 527, status: 'processing', time: '1d ago', location: 'Suburbs', date: 'Feb 11' },
    { id: 'ORD-1844', customer: 'James Wilson', items: 2, total: 153, status: 'delivered', time: '2d ago', location: 'Downtown', date: 'Feb 10' }
  ];

  const customers = [
    { id: 1, name: 'Sarah Johnson', email: 'sarah@email.com', orders: 12, spent: 2847, last: '2h ago' },
    { id: 2, name: 'Mike Chen', email: 'mike@email.com', orders: 8, spent: 1593, last: '5h ago' },
    { id: 3, name: 'Emily Davis', email: 'emily@email.com', orders: 15, spent: 3621, last: '1d ago' },
    { id: 4, name: 'James Wilson', email: 'james@email.com', orders: 5, spent: 892, last: '2d ago' }
  ];

  // Cart Functions
  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => 
        item.id === product.id ? {...item, qty: item.qty + 1} : item
      ));
    } else {
      setCart([...cart, {...product, qty: 1}]);
    }
  };

  const updateQty = (id, change) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = item.qty + change;
        return newQty > 0 ? {...item, qty: newQty} : item;
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));
  const cartTotal = () => cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  
  const filteredProducts = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchSearch && matchCat;
  });

  // Request Location Permission
  useEffect(() => {
    // In a real app, use expo-location
    // import * as Location from 'expo-location';
    // const getLocation = async () => {
    //   let { status } = await Location.requestForegroundPermissionsAsync();
    //   if (status === 'granted') {
    //     let location = await Location.getCurrentPositionAsync({});
    //     setUserLocation({ lat: location.coords.latitude, lng: location.coords.longitude, address: 'Current Location' });
    //   }
    // };
    // getLocation();
  }, []);

  // ==================
  // MODALS
  // ==================

  const LoginModal = () => (
    <Modal visible={showLoginModal} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Welcome to B&S</Text>
            <TouchableOpacity onPress={() => setShowLoginModal(false)}>
              <Text style={styles.closeButton}>✕</Text>
            </TouchableOpacity>
          </View>
          <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#94a3b8" />
          <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#94a3b8" secureTextEntry />
          <TouchableOpacity 
            style={styles.loginButton}
            onPress={() => { setIsAuthenticated(true); setShowLoginModal(false); }}
          >
            <LinearGradient colors={['#fbbf24', '#f59e0b']} style={styles.gradientButton}>
              <Text style={styles.loginButtonText}>Sign In</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  const NotificationsPanel = () => (
    <Modal visible={showNotifications} animationType="slide">
      <SafeAreaView style={styles.fullScreen}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>Notifications</Text>
          <TouchableOpacity onPress={() => setShowNotifications(false)}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.panelContent}>
          {notifications.map(n => (
            <View key={n.id} style={[styles.notificationCard, !n.read && styles.unreadNotification]}>
              <View style={styles.notificationHeader}>
                <Text style={styles.notificationTitle}>{n.title}</Text>
                <Text style={styles.notificationTime}>{n.time}</Text>
              </View>
              <Text style={styles.notificationMessage}>{n.message}</Text>
            </View>
          ))}
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );

  const CartDrawer = () => (
    <Modal visible={showCart} animationType="slide">
      <SafeAreaView style={styles.fullScreen}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>Cart ({cart.length})</Text>
          <TouchableOpacity onPress={() => setShowCart(false)}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.panelContent}>
          {cart.length === 0 ? (
            <View style={styles.emptyCart}>
              <Text style={styles.emptyCartIcon}>🛒</Text>
              <Text style={styles.emptyCartText}>Your cart is empty</Text>
            </View>
          ) : (
            cart.map(item => (
              <View key={item.id} style={styles.cartItem}>
                <Text style={styles.cartItemIcon}>{item.image}</Text>
                <View style={styles.cartItemDetails}>
                  <Text style={styles.cartItemName}>{item.name}</Text>
                  <Text style={styles.cartItemPrice}>${item.price}</Text>
                  <View style={styles.qtyControls}>
                    <TouchableOpacity style={styles.qtyButton} onPress={() => updateQty(item.id, -1)}>
                      <Text style={styles.qtyButtonText}>-</Text>
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{item.qty}</Text>
                    <TouchableOpacity style={styles.qtyButton} onPress={() => updateQty(item.id, 1)}>
                      <Text style={styles.qtyButtonText}>+</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.removeButton} onPress={() => removeFromCart(item.id)}>
                      <Text style={styles.removeButtonText}>🗑️</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))
          )}
        </ScrollView>
        {cart.length > 0 && (
          <View style={styles.cartFooter}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalAmount}>${cartTotal()}</Text>
            </View>
            <TouchableOpacity onPress={() => { setShowCart(false); setShowPaymentModal(true); }}>
              <LinearGradient colors={['#0ea5e9', '#0284c7']} style={styles.checkoutButton}>
                <Text style={styles.checkoutButtonText}>Checkout</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        )}
      </SafeAreaView>
    </Modal>
  );

  const PaymentModal = () => (
    <Modal visible={showPaymentModal} animationType="slide">
      <SafeAreaView style={styles.fullScreen}>
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>Payment</Text>
          <TouchableOpacity onPress={() => setShowPaymentModal(false)}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.panelContent}>
          <View style={styles.addressCard}>
            <Text style={styles.addressLabel}>📍 Delivery to</Text>
            <Text style={styles.addressText}>{userLocation.address}</Text>
          </View>
          <TextInput style={styles.input} placeholder="Card Number" placeholderTextColor="#94a3b8" />
          <View style={styles.cardRow}>
            <TextInput style={[styles.input, styles.cardInput]} placeholder="MM/YY" placeholderTextColor="#94a3b8" />
            <TextInput style={[styles.input, styles.cardInput]} placeholder="CVV" placeholderTextColor="#94a3b8" />
          </View>
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text>Items ({cart.length})</Text>
              <Text style={styles.summaryValue}>${cartTotal()}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text>Delivery</Text>
              <Text style={[styles.summaryValue, styles.freeText]}>Free</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.summaryTotal}>Total</Text>
              <Text style={styles.summaryTotalAmount}>${cartTotal()}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={() => {
            setShowPaymentModal(false);
            setCart([]);
            Alert.alert('Success', 'Order placed successfully! 🎉');
          }}>
            <LinearGradient colors={['#10b981', '#059669']} style={styles.payButton}>
              <Text style={styles.payButtonText}>Complete Payment</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );

  const ProductModal = () => selectedProduct && (
    <Modal visible={!!selectedProduct} animationType="slide">
      <SafeAreaView style={styles.fullScreen}>
        <View style={styles.productHeader}>
          <Text style={styles.productEmoji}>{selectedProduct.image}</Text>
          <TouchableOpacity style={styles.closeProductButton} onPress={() => setSelectedProduct(null)}>
            <Text style={styles.closeButton}>✕</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.productContent}>
          <Text style={styles.productSeller}>{selectedProduct.seller}</Text>
          <Text style={styles.productName}>{selectedProduct.name}</Text>
          <View style={styles.ratingRow}>
            <Text>⭐ {selectedProduct.rating}</Text>
            <Text style={styles.reviewCount}>({selectedProduct.reviews})</Text>
          </View>
          <Text style={styles.productDesc}>{selectedProduct.desc}</Text>
          <Text style={styles.productPrice}>${selectedProduct.price}</Text>
          <TouchableOpacity onPress={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>
            <LinearGradient colors={['#0ea5e9', '#0284c7']} style={styles.addToCartButton}>
              <Text style={styles.addToCartText}>Add to Cart</Text>
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );

  // ==================
  // MAIN SCREENS
  // ==================

  // Role Selection
  if (!userMode) {
    return (
      <LinearGradient colors={['#0f172a', '#1e293b', '#334155']} style={styles.fullScreen}>
        <StatusBar barStyle="light-content" />
        <SafeAreaView style={styles.container}>
          <View style={styles.roleSelectionContainer}>
            <Text style={styles.logo}>🚀</Text>
            <Text style={styles.appTitle}>B&S</Text>
            <Text style={styles.appSubtitle}>Complete Business Management Suite</Text>
            
            <TouchableOpacity onPress={() => setUserMode('seller')} style={styles.roleCard}>
              <LinearGradient colors={['#1e293b', '#0f172a']} style={styles.roleCardGradient}>
                <View style={styles.roleIcon}>
                  <Text style={styles.roleIconText}>📦</Text>
                </View>
                <Text style={styles.roleTitle}>I'm a Seller</Text>
                <Text style={styles.roleDesc}>Manage inventory, track orders, analyze sales</Text>
                <Text style={styles.arrow}>→</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setUserMode('buyer')} style={styles.roleCard}>
              <LinearGradient colors={['#1e293b', '#0f172a']} style={styles.roleCardGradient}>
                <View style={styles.roleIcon}>
                  <Text style={styles.roleIconText}>🛍️</Text>
                </View>
                <Text style={styles.roleTitle}>I'm a Buyer</Text>
                <Text style={styles.roleDesc}>Browse products, place orders, track deliveries</Text>
                <Text style={styles.arrow}>→</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  // Seller Dashboard
  if (userMode === 'seller') {
    return (
      <SafeAreaView style={styles.fullScreen}>
        <StatusBar barStyle="light-content" />
        {showNotifications && <NotificationsPanel />}
        <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.headerTitle}>Seller Dashboard</Text>
              <Text style={styles.headerSubtitle}>Welcome, {userData.name}!</Text>
            </View>
            <View style={styles.headerIcons}>
              <TouchableOpacity style={styles.notifButton} onPress={() => setShowNotifications(true)}>
                <Text>🔔</Text>
                {notifications.filter(n => !n.read).length > 0 && <View style={styles.badge} />}
              </TouchableOpacity>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{userData.avatar}</Text>
              </View>
            </View>
          </View>
          
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>💰</Text>
              <Text style={styles.statValue}>$12.4K</Text>
              <Text style={styles.statLabel}>Revenue</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📦</Text>
              <Text style={styles.statValue}>247</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📈</Text>
              <Text style={styles.statValue}>23%</Text>
              <Text style={styles.statLabel}>Growth</Text>
            </View>
          </View>
        </LinearGradient>

        <ScrollView style={styles.content}>
          <TouchableOpacity>
            <LinearGradient colors={['#fbbf24', '#f59e0b']} style={styles.addProductCard}>
              <View>
                <Text style={styles.addProductTitle}>Add New Product</Text>
                <Text style={styles.addProductDesc}>Expand your inventory</Text>
              </View>
              <Text style={styles.plusIcon}>+</Text>
            </LinearGradient>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Recent Orders</Text>
          {orders.slice(0, 3).map(o => (
            <View key={o.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <View>
                  <Text style={styles.orderId}>{o.id}</Text>
                  <Text style={styles.orderCustomer}>{o.customer} • {o.items} items</Text>
                </View>
                <View style={styles.orderRight}>
                  <Text style={styles.orderTotal}>${o.total}</Text>
                  <Text style={styles.orderTime}>{o.time}</Text>
                </View>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{o.status}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📊</Text>
            <Text style={styles.navLabel}>Dashboard</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📦</Text>
            <Text style={styles.navLabel}>Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📈</Text>
            <Text style={styles.navLabel}>Analytics</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>👥</Text>
            <Text style={styles.navLabel}>Customers</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  // Buyer Marketplace
  if (userMode === 'buyer') {
    return (
      <SafeAreaView style={styles.fullScreen}>
        <StatusBar barStyle="light-content" />
        {showCart && <CartDrawer />}
        {showPaymentModal && <PaymentModal />}
        {selectedProduct && <ProductModal />}
        
        <LinearGradient colors={['#0f172a', '#1e293b']} style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.headerTitle}>Marketplace</Text>
              <Text style={styles.headerSubtitle}>Discover amazing products</Text>
            </View>
            <TouchableOpacity style={styles.cartButton} onPress={() => setShowCart(true)}>
              <Text>🛒</Text>
              {cart.length > 0 && (
                <View style={styles.cartBadge}>
                  <Text style={styles.cartBadgeText}>{cart.length}</Text>
                </View>
              )}
            </TouchableOpacity>
          </View>
          
          <View style={styles.searchBar}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search products..."
              placeholderTextColor="#94a3b8"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
        </LinearGradient>

        <ScrollView style={styles.content}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
            {['All', 'Electronics', 'Fashion', 'Food & Beverage', 'Home & Living', 'Sports'].map(cat => (
              <TouchableOpacity
                key={cat}
                style={[styles.categoryChip, selectedCategory === cat && styles.categoryChipActive]}
                onPress={() => setSelectedCategory(cat)}
              >
                <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <LinearGradient colors={['#0ea5e9', '#0284c7']} style={styles.promoCard}>
            <Text style={styles.promoLabel}>SPECIAL OFFER</Text>
            <Text style={styles.promoTitle}>🎉 Free Delivery</Text>
            <Text style={styles.promoDesc}>On orders over $50 • Limited time</Text>
          </LinearGradient>

          <Text style={styles.sectionTitle}>Popular Products</Text>
          <View style={styles.productsGrid}>
            {filteredProducts.map(p => (
              <TouchableOpacity key={p.id} style={styles.productCard} onPress={() => setSelectedProduct(p)}>
                <View style={styles.productImageContainer}>
                  <Text style={styles.productEmoji}>{p.image}</Text>
                </View>
                <Text style={styles.productSeller}>{p.seller}</Text>
                <Text style={styles.productCardName}>{p.name}</Text>
                <View style={styles.productFooter}>
                  <Text style={styles.productCardPrice}>${p.price}</Text>
                  <TouchableOpacity onPress={(e) => { e.stopPropagation(); addToCart(p); }}>
                    <LinearGradient colors={['#0ea5e9', '#0284c7']} style={styles.addButton}>
                      <Text style={styles.addButtonText}>Add</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>🛍️</Text>
            <Text style={[styles.navLabel, styles.navLabelActive]}>Shop</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>🔍</Text>
            <Text style={styles.navLabel}>Search</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>🚚</Text>
            <Text style={styles.navLabel}>Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>👤</Text>
            <Text style={styles.navLabel}>Account</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  
  // Role Selection
  roleSelectionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 60,
  },
  logo: {
    fontSize: 64,
    marginBottom: 20,
  },
  appTitle: {
    fontSize: 42,
    fontWeight: '800',
    color: '#fbbf24',
    marginBottom: 8,
  },
  appSubtitle: {
    fontSize: 16,
    color: '#94a3b8',
    marginBottom: 60,
  },
  roleCard: {
    width: '100%',
    marginBottom: 24,
    borderRadius: 24,
    overflow: 'hidden',
  },
  roleCardGradient: {
    padding: 32,
    borderWidth: 2,
    borderColor: '#334155',
    borderRadius: 24,
  },
  roleIcon: {
    width: 64,
    height: 64,
    backgroundColor: '#fbbf24',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  roleIconText: {
    fontSize: 32,
  },
  roleTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  roleDesc: {
    fontSize: 16,
    color: '#94a3b8',
  },
  arrow: {
    position: 'absolute',
    right: 24,
    top: '50%',
    fontSize: 28,
    color: '#fbbf24',
  },

  // Header
  header: {
    padding: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#94a3b8',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 12,
  },
  notifButton: {
    width: 44,
    height: 44,
    backgroundColor: 'rgba(251, 191, 36, 0.2)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    backgroundColor: '#ef4444',
    borderRadius: 4,
  },
  avatar: {
    width: 44,
    height: 44,
    backgroundColor: '#fbbf24',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 20,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#94a3b8',
  },

  // Search
  searchBar: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 16,
    padding: 14,
    marginTop: 16,
  },
  searchInput: {
    color: '#fff',
    fontSize: 16,
  },

  // Content
  content: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
    marginTop: 16,
    marginBottom: 16,
  },

  // Add Product Card
  addProductCard: {
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  addProductTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 6,
  },
  addProductDesc: {
    fontSize: 14,
    color: '#713f12',
  },
  plusIcon: {
    fontSize: 32,
    fontWeight: '700',
    color: '#0f172a',
  },

  // Orders
  orderCard: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  orderId: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  orderCustomer: {
    fontSize: 14,
    color: '#64748b',
  },
  orderRight: {
    alignItems: 'flex-end',
  },
  orderTotal: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  orderTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  statusBadge: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#fef3c7',
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fbbf24',
  },

  // Categories
  categories: {
    marginBottom: 24,
  },
  categoryChip: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    marginRight: 12,
  },
  categoryChipActive: {
    backgroundColor: '#0ea5e9',
    borderColor: '#0ea5e9',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748b',
  },
  categoryTextActive: {
    color: '#fff',
  },

  // Promo Card
  promoCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
  },
  promoLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 8,
  },
  promoTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  promoDesc: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },

  // Products Grid
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  productCard: {
    width: (width - 52) / 2,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 20,
    marginBottom: 16,
    overflow: 'hidden',
  },
  productImageContainer: {
    backgroundColor: '#f8fafc',
    padding: 32,
    alignItems: 'center',
  },
  productEmoji: {
    fontSize: 64,
  },
  productSeller: {
    fontSize: 12,
    color: '#94a3b8',
    fontWeight: '600',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  productCardName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  productCardPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0ea5e9',
  },
  addButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  addButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
  },

  // Bottom Nav
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 12,
    paddingBottom: 20,
    paddingHorizontal: 20,
    justifyContent: 'space-around',
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  navLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#94a3b8',
  },
  navLabelActive: {
    color: '#0ea5e9',
  },

  // Modals
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 32,
    width: '100%',
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
  },
  closeButton: {
    fontSize: 24,
    color: '#64748b',
  },
  input: {
    borderWidth: 2,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
    color: '#0f172a',
  },
  loginButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  gradientButton: {
    padding: 14,
    alignItems: 'center',
  },
  loginButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },

  // Panels
  panelHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  panelTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0f172a',
  },
  panelContent: {
    padding: 16,
  },

  // Notifications
  notificationCard: {
    padding: 16,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 12,
    marginBottom: 12,
  },
  unreadNotification: {
    backgroundColor: '#fef3c7',
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  notificationTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
  },
  notificationTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  notificationMessage: {
    fontSize: 14,
    color: '#64748b',
  },

  // Cart
  emptyCart: {
    alignItems: 'center',
    padding: 40,
  },
  emptyCartIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyCartText: {
    fontSize: 16,
    color: '#94a3b8',
  },
  cartItem: {
    flexDirection: 'row',
    padding: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    marginBottom: 12,
  },
  cartItemIcon: {
    fontSize: 40,
    width: 60,
    height: 60,
    backgroundColor: '#fff',
    borderRadius: 12,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  cartItemDetails: {
    flex: 1,
    marginLeft: 16,
  },
  cartItemName: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  cartItemPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0ea5e9',
    marginBottom: 8,
  },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyButton: {
    width: 32,
    height: 32,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0f172a',
  },
  qtyText: {
    fontSize: 16,
    fontWeight: '600',
    marginHorizontal: 12,
    minWidth: 30,
    textAlign: 'center',
  },
  removeButton: {
    marginLeft: 'auto',
    padding: 8,
  },
  removeButtonText: {
    fontSize: 18,
  },
  cartFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    color: '#64748b',
  },
  totalAmount: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0ea5e9',
  },
  checkoutButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },

  // Payment
  addressCard: {
    padding: 16,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    marginBottom: 20,
  },
  addressLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 8,
  },
  addressText: {
    fontSize: 14,
    color: '#64748b',
  },
  cardRow: {
    flexDirection: 'row',
    gap: 16,
  },
  cardInput: {
    flex: 1,
  },
  summaryCard: {
    padding: 20,
    backgroundColor: '#f8fafc',
    borderRadius: 12,
    marginBottom: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  summaryValue: {
    fontWeight: '600',
  },
  freeText: {
    color: '#10b981',
  },
  summaryTotal: {
    fontSize: 16,
    fontWeight: '700',
  },
  summaryTotalAmount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0ea5e9',
  },
  payButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  payButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },

  // Product Modal
  productHeader: {
    backgroundColor: '#f8fafc',
    padding: 60,
    alignItems: 'center',
    position: 'relative',
  },
  closeProductButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  productContent: {
    padding: 32,
  },
  productName: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 12,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  reviewCount: {
    color: '#94a3b8',
  },
  productDesc: {
    fontSize: 15,
    color: '#64748b',
    marginBottom: 20,
    lineHeight: 24,
  },
  productPrice: {
    fontSize: 32,
    fontWeight: '700',
    color: '#0ea5e9',
    marginBottom: 20,
  },
  addToCartButton: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  addToCartText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
  },
  cartButton: {
    width: 44,
    height: 44,
    backgroundColor: 'rgba(14, 165, 233, 0.2)',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
  },
});
