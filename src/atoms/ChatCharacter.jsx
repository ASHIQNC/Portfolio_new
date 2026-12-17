import { useEffect } from 'react';
import { useRive, useStateMachineInput } from '@rive-app/react-canvas';

const MACHINE = 'State Machine_call';
const MOUTH = 'Lipsync'; // number input: 0 is closed, 1 to 5 are mouth shapes

function ChatCharacter({ state = 'idle' }) {
  const { rive, RiveComponent } = useRive({
    src: '/animations/chat-character.riv',
    stateMachines: MACHINE,
    autoplay: true,
  });
  const mouth = useStateMachineInput(rive, MACHINE, MOUTH);

  useEffect(() => {
    if (!mouth || state !== 'speaking') return;
    const timer = setInterval(() => {
      mouth.value = 1 + Math.floor(Math.random() * 5);
    }, 120);
    return () => {
      clearInterval(timer);
      mouth.value = 0;
    };
  }, [mouth, state]);

  return (
    <div className='h-16 w-16 shrink-0' role='img' aria-label={`Virtual assistant ${state}`}>
      <RiveComponent />
    </div>
  );
}

export default ChatCharacter;
