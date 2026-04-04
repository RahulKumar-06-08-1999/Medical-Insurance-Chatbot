import "./SidebarNavStyles.css";
import { assets } from "../../assets/assets";
import { useContext, useState } from "react";
import { ChatContext } from "../../context/ChatState";
const SidebarNavigation = () => {
	const [extended, setExtended] = useState(false);
	const { onSent, prevPrompts, setRecentPrompt, newChat } = useContext(ChatContext);

	const loadPreviousPrompt = async (prompt) => {
		setRecentPrompt(prompt);
		await onSent(prompt);
	};
	return (
		<div className="sidebar-nav">
			<div className="nav-top">
				<img
					src={assets.menu_icon}
					className="nav-menu"
					alt="menu-icon"
					onClick={() => {
						setExtended((prev) => !prev);
					}}
				/>
				<div className="nav-new-chat">
					<img src={assets.plus_icon} alt="" onClick={()=>{
                        newChat()
                    }} />
					{extended ? <p>New Chat</p> : null}
				</div>
				{extended ? (
					<div className="nav-recent">
						<p className="nav-recent-title">Recent</p>
						{prevPrompts.map((item, index) => {
							return (
								<div key={index} onClick={()=>{
                                    loadPreviousPrompt(item)
                                }} className="nav-recent-entry">
									<img src={assets.message_icon} alt="" />
									<p>{item.slice(0, 18)}...</p>
								</div>
							);
						})}
					</div>
				) : null}
			</div>
			<div className="nav-bottom">
				<div className="nav-bottom-item nav-recent-entry">
					<img src={assets.question_icon} alt="" />
					{extended ? <p>Help desk</p> : null}
				</div>
				<div className="nav-bottom-item nav-recent-entry">
					<img src={assets.history_icon} alt="" />
					{extended ? <p>History</p> : null}
				</div>
				<div className="nav-bottom-item nav-recent-entry">
					<img src={assets.setting_icon} alt="" />
					{extended ? <p>Settings</p> : null}
				</div>
			</div>
		</div>
	);
};

export default SidebarNavigation;
