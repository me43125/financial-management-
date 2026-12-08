import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "../../store/appStore";
import TerminalSequence from "../../features/opening/TerminalSequence";

export default function TerminalPage() {
  const navigate = useNavigate();
  const { screen } = useAppStore();

  useEffect(() => {
    if (screen === "galaxy") {
      navigate("/fireworks");
    }
  }, [screen, navigate]);

  return <TerminalSequence />;
}
