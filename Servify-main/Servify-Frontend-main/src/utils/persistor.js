import { persistStore } from 'redux-persist';
import appStore from './appStore';

const persistor = persistStore(appStore);

export default persistor;
