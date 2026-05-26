const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const fileMapping = {
  // Components
  'Button': 'components/Button',
  'Modal': 'components/Modal',
  'Spinner': 'components/Spinner',
  'EmptyState': 'components/EmptyState',
  'ErrorMessage': 'components/ErrorMessage',
  'Navbar': 'components/Navbar',
  
  // Hooks
  'useDebounce': 'hooks/useDebounce',
  
  // Utils
  'formatCurrency': 'utils/formatCurrency',
  'truncateText': 'utils/truncateText',
  
  // Services
  'apiClient': 'services/apiClient',
  
  // Auth
  'LoginForm': 'features/auth/LoginForm',
  'LogoutButton': 'features/auth/LogoutButton',
  'loginService': 'features/auth/loginService',
  'useLogin': 'features/auth/useLogin',
  
  // Cart
  'CartItem': 'features/cart/CartItem',
  'CartSummary': 'features/cart/CartSummary',
  'CheckoutModal': 'features/cart/CheckoutModal',
  'cartService': 'features/cart/cartService',
  'useCart': 'features/cart/useCart',
  
  // Products
  'ProductCard': 'features/products/ProductCard',
  'ProductList': 'features/products/ProductList',
  'productsService': 'features/products/productsService',
  'useProducts': 'features/products/useProducts',
  
  // Orders
  'OrderCard': 'features/orders/OrderCard',
  'OrdersList': 'features/orders/OrdersList',
  'ordersService': 'features/orders/ordersService',
  
  // Dashboard
  'Dashboard': 'features/dashboard/Dashboard'
};

function getRelativePath(fromPath, toPath) {
  let rel = path.relative(path.dirname(fromPath), toPath);
  if (!rel.startsWith('.')) {
    rel = './' + rel;
  }
  // Convert backslashes to forward slashes for imports
  return rel.replace(/\\/g, '/');
}

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (file.endsWith('.js') || file.endsWith('.jsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      let modified = false;
      const lines = content.split('\n');
      for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        if (line.trim().startsWith('import ')) {
          // Look for from './Something' or from '../Something'
          const regex = /from\s+['"]([\.\/]+)([A-Za-z0-9_]+)['"]/g;
          let match;
          while ((match = regex.exec(line)) !== null) {
            const moduleName = match[2];
            if (fileMapping[moduleName]) {
              const targetFullPath = path.join(srcDir, fileMapping[moduleName]);
              const newRelPath = getRelativePath(fullPath, targetFullPath);
              line = line.replace(match[0], `from '${newRelPath}'`);
              modified = true;
            }
          }
          lines[i] = line;
        }
      }
      
      if (modified) {
        fs.writeFileSync(fullPath, lines.join('\n'), 'utf8');
        console.log(`Updated imports in ${fullPath}`);
      }
    }
  }
}

processDirectory(srcDir);
