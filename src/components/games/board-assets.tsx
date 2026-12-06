import type { ComponentType } from 'react';
import type { SvgProps } from 'react-native-svg';
import liveSquare0 from '../../../assets/figma/games-live-square.svg';
import liveSquare1 from '../../../assets/figma/games-live-square1.svg';
import liveSquare2 from '../../../assets/figma/games-live-square2.svg';
import liveSquare3 from '../../../assets/figma/games-live-square3.svg';
import liveSquare4 from '../../../assets/figma/games-live-square4.svg';
import liveSquare5 from '../../../assets/figma/games-live-square5.svg';
import liveSquare6 from '../../../assets/figma/games-live-square6.svg';
import liveSquare7 from '../../../assets/figma/games-live-square7.svg';
import liveSquare8 from '../../../assets/figma/games-live-square8.svg';
import liveSquare9 from '../../../assets/figma/games-live-square9.svg';
import liveSquare10 from '../../../assets/figma/games-live-square10.svg';
import liveSquare11 from '../../../assets/figma/games-live-square11.svg';
import liveSquare12 from '../../../assets/figma/games-live-square12.svg';
import livePiece0 from '../../../assets/figma/games-live-chess-piece.svg';
import livePiece1 from '../../../assets/figma/games-live-chess-piece1.svg';
import livePiece2 from '../../../assets/figma/games-live-chess-piece2.svg';
import livePiece3 from '../../../assets/figma/games-live-chess-piece3.svg';
import livePiece4 from '../../../assets/figma/games-live-chess-piece4.svg';
import livePiece5 from '../../../assets/figma/games-live-chess-piece5.svg';
import livePiece6 from '../../../assets/figma/games-live-chess-piece6.svg';
import resultSquare0 from '../../../assets/figma/games-result-square.svg';
import resultSquare1 from '../../../assets/figma/games-result-square1.svg';
import resultSquare2 from '../../../assets/figma/games-result-square2.svg';
import resultSquare3 from '../../../assets/figma/games-result-square3.svg';
import resultSquare4 from '../../../assets/figma/games-result-square4.svg';
import resultSquare5 from '../../../assets/figma/games-result-square5.svg';
import resultSquare6 from '../../../assets/figma/games-result-square6.svg';
import resultSquare7 from '../../../assets/figma/games-result-square7.svg';
import resultSquare8 from '../../../assets/figma/games-result-square8.svg';
import resultSquare9 from '../../../assets/figma/games-result-square9.svg';
import resultSquare10 from '../../../assets/figma/games-result-square10.svg';
import resultSquare11 from '../../../assets/figma/games-result-square11.svg';
import resultSquare12 from '../../../assets/figma/games-result-square12.svg';
import resultPiece0 from '../../../assets/figma/games-result-chess-piece.svg';
import resultPiece1 from '../../../assets/figma/games-result-chess-piece1.svg';
import resultPiece2 from '../../../assets/figma/games-result-chess-piece2.svg';
import resultPiece3 from '../../../assets/figma/games-result-chess-piece3.svg';
import resultPiece4 from '../../../assets/figma/games-result-chess-piece4.svg';
import resultPiece5 from '../../../assets/figma/games-result-chess-piece5.svg';
import resultPiece6 from '../../../assets/figma/games-result-chess-piece6.svg';

type SvgAsset = ComponentType<SvgProps>;
export const boardAssets: Record<'live' | 'result', { squares: SvgAsset[]; pieces: SvgAsset[] }> = {
 live: { squares: [liveSquare0, liveSquare1, liveSquare2, liveSquare3, liveSquare4, liveSquare5, liveSquare6, liveSquare7, liveSquare8, liveSquare9, liveSquare10, liveSquare11, liveSquare12], pieces: [livePiece0, livePiece1, livePiece2, livePiece3, livePiece4, livePiece5, livePiece6] },
 result: { squares: [resultSquare0, resultSquare1, resultSquare2, resultSquare3, resultSquare4, resultSquare5, resultSquare6, resultSquare7, resultSquare8, resultSquare9, resultSquare10, resultSquare11, resultSquare12], pieces: [resultPiece0, resultPiece1, resultPiece2, resultPiece3, resultPiece4, resultPiece5, resultPiece6] },
};

