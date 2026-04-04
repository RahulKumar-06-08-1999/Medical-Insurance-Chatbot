
import ReactDOM from 'react-dom/client'
import NebulaChatApp from './NebulaChatApp.jsx'
import './styles/NebulaBaseStyles.css'
import ChatStateProvider from './context/ChatState.jsx'

ReactDOM.createRoot(document.getElementById("nebula-root")).render(
	<ChatStateProvider>
		<NebulaChatApp />
	</ChatStateProvider>
);
