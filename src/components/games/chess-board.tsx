import { StyleSheet, Text, View } from 'react-native';

import { liveBoard, resultBoard, type ChessCellData } from './board-layouts';
import { boardAssets } from './board-assets';
import { fonts } from '@/constants/design';
import { useResponsiveMetrics } from '@/utils/responsive';

export function ChessBoard({ variant = 'live' }: { variant?: 'live' | 'result' }) {
  const { contentWidth, dimension, fontSize } = useResponsiveMetrics();
  const cells: ChessCellData[] = variant === 'live' ? liveBoard : resultBoard;
  const assets = boardAssets[variant];
  const size = Math.min(contentWidth - dimension(40), dimension(350));
  const scale = size / 350;
  return (
    <View accessibilityLabel={variant === 'live' ? 'Chess board, white to move' : 'Final chess position'} style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <View style={[styles.board, { transform: [{ scale }] }]}>
        {Array.from({ length: 8 }, (_, row) => (
          <View key={row} style={styles.row}>
            {Array.from({ length: 8 }, (_, column) => {
              const cell = cells[row * 8 + column];
              const Square = cell.square === undefined ? undefined : assets.squares[cell.square];
              const Piece = cell.piece === undefined ? undefined : assets.pieces[cell.piece];
              return (
                <View key={column} style={[styles.cell, { backgroundColor: cell.background ?? '#AEBAD2' }]}>
                  {Square ? <View pointerEvents="none" style={StyleSheet.absoluteFill}><Square /></View> : null}
                  {Piece ? <View pointerEvents="none" style={[styles.piece, { width: dimension(43.75), height: dimension(43.75) }]}><Piece /></View> : null}
                  {column === 0 ? <Text style={[styles.coordinate, styles.rank, { fontSize: fontSize(6) }]}>{8 - row}</Text> : null}
                  {row === 7 ? <Text style={[styles.coordinate, styles.file, { fontSize: fontSize(6) }]}>{String.fromCharCode(97 + column)}</Text> : null}
                </View>
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  board: { width: 350, height: 350, overflow: 'hidden' },
  row: { width: 350, height: 43.75, flexDirection: 'row' },
  cell: { position: 'relative', width: 43.75, height: 43.75, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  piece: { position: 'absolute', top: 0, left: 0, zIndex: 2, alignItems: 'center', justifyContent: 'center' },
  coordinate: { position: 'absolute', zIndex: 2, color: '#222D40', fontFamily: fonts.regular },
  rank: { left: 2, top: 1 },
  file: { right: 3, bottom: 1 },
});
