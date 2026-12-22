
import React, { useContext, useState } from 'react';
import withAuth from '../utils/withAuth';
import { useNavigate } from 'react-router-dom';
import '../App.css';

import {
    Button,
    IconButton,
    TextField
} from '@mui/material';

import RestoreIcon from '@mui/icons-material/Restore';
import VideoCallIcon from '@mui/icons-material/VideoCall';
import LogoutIcon from '@mui/icons-material/Logout';

import { AuthContext } from '../contexts/AuthContext';

function HomeComponent() {

    const navigate = useNavigate();

    const [meetingCode, setMeetingCode] = useState("");

    const { addToUserHistory } = useContext(AuthContext);

    const handleJoinVideoCall = async () => {
        const code = meetingCode.trim();

        if (!code) {
            alert("Please enter a meeting code");
            return;
        }

        try {
            await addToUserHistory(code);
            navigate(`/${code}`);
        } catch (error) {
            console.error("Unable to join meeting:", error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/auth");
    };

    return (
        <div className="homePage">

            {/* Navigation Bar */}
            <nav className="homeNavBar">

                <div className="homeLogo">
                    <VideoCallIcon />
                    <h2>Let's Video Call</h2>
                </div>

                <div className="homeNavActions">

                    <Button
                        className="historyBtn"
                        startIcon={<RestoreIcon />}
                        onClick={() => navigate("/history")}
                    >
                        History
                    </Button>

                    <Button
                        className="logoutBtn"
                        startIcon={<LogoutIcon />}
                        onClick={handleLogout}
                    >
                        Logout
                    </Button>

                </div>
            </nav>

            {/* Main Section */}
            <main className="homeMain">

                <div className="homeLeftPanel">

                    <div className="homeBadge">
                        <span className="onlineDot"></span>
                        Video meetings made simple
                    </div>

                    <h1>
                        Connect.
                        <br />
                        Communicate.
                        <br />
                        <span>Collaborate.</span>
                    </h1>

                    <p className="homeDescription">
                        Experience seamless video conversations.
                        Connect with friends, colleagues and teams
                        from anywhere, anytime.
                    </p>

                    <div className="meetingBox">

                        <h3>Join a meeting</h3>

                        <p>Enter your meeting code to get started.</p>

                        <div className="meetingInputGroup">

                            <TextField
                                fullWidth
                                value={meetingCode}
                                onChange={e => setMeetingCode(e.target.value)}
                                placeholder="Enter meeting code"
                                variant="outlined"
                                onKeyDown={e => {
                                    if (e.key === "Enter") {
                                        handleJoinVideoCall();
                                    }
                                }}
                            />

                            <Button
                                variant="contained"
                                onClick={handleJoinVideoCall}
                                disabled={!meetingCode.trim()}
                            >
                                Join Meeting
                            </Button>

                        </div>

                    </div>

                    <div className="homeFeatures">

                        <div>
                            <span>🎥</span>
                            HD Video Calls
                        </div>

                        <div>
                            <span>🔒</span>
                            Easy Connectivity
                        </div>

                        <div>
                            <span>💬</span>
                            Live Chat
                        </div>

                    </div>

                </div>

                {/* Right Illustration */}
                <div className="homeRightPanel">

                    <div className="homeImageCard">

                        <img
                            src="/logo3.png"
                            alt="Video conferencing illustration"
                        />

                        <div className="floatingCard">
                            <span className="onlineDot"></span>
                            Your conversations, connected.
                        </div>

                    </div>

                    <div className="decorationCircle circleOne"></div>
                    <div className="decorationCircle circleTwo"></div>

                </div>

            </main>

            <footer className="homeFooter">
                © Let's Video Call. Connect from anywhere.
            </footer>

        </div>
    );
}

export default withAuth(HomeComponent);
