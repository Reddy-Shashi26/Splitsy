import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Theme } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

interface CalculatorKeypadProps {
  onValueChange: (value: number, expressionString: string) => void;
  onSubmit: (finalValue: number) => void;
}

export function CalculatorKeypad({ onValueChange, onSubmit }: CalculatorKeypadProps) {
  const [expression, setExpression] = useState('0');

  const evaluateMath = (expr: string): number => {
    try {
      // Remove trailing operators before evaluating
      const safeExpr = expr.replace(/[+\-*/.]$/, '');
      if (!safeExpr) return 0;
      // Evaluate basic math safely
      const result = new Function('return ' + safeExpr)();
      return Number.isFinite(result) ? Number(result.toFixed(2)) : 0;
    } catch {
      return 0;
    }
  };

  const handlePress = (val: string) => {
    setExpression(prev => {
      let nextExpr = prev;

      if (val === 'C') {
        nextExpr = '0';
      } else if (val === 'DEL') {
        nextExpr = prev.length > 1 ? prev.slice(0, -1) : '0';
      } else if (val === '=') {
        nextExpr = String(evaluateMath(prev));
      } else if (['+', '-', '*', '/'].includes(val)) {
        // Replace operator if user changed their mind
        if (['+', '-', '*', '/'].includes(prev.slice(-1))) {
          nextExpr = prev.slice(0, -1) + val;
        } else {
          nextExpr = prev + val;
        }
      } else if (val === '.') {
        // Prevent multiple decimals in the current operand chunk
        const operandChunks = prev.split(/[+\-*/]/);
        const lastChunk = operandChunks[operandChunks.length - 1];
        if (!lastChunk.includes('.')) {
          nextExpr = prev + val;
        }
      } else {
        // Value is a Number (0-9)
        if (prev === '0') {
          nextExpr = val;
        } else {
          nextExpr = prev + val;
        }
      }

      // Fire callback to parent so they can update the UI display live
      if (!['+', '-', '*', '/', '.'].includes(nextExpr.slice(-1))) {
        onValueChange(evaluateMath(nextExpr), nextExpr);
      } else {
        onValueChange(evaluateMath(nextExpr.slice(0, -1)), nextExpr);
      }

      return nextExpr;
    });
  };

  const renderButton = (val: string, color?: string, flexLayout: number = 1) => {
    const isOperator = ['+', '-', '*', '/', '='].includes(val);
    const isAction = ['C', 'DEL', 'DONE'].includes(val);

    return (
      <TouchableOpacity
        key={val}
        activeOpacity={0.7}
        style={[
          styles.btn,
          { flex: flexLayout },
          isOperator && styles.btnOperator,
          val === 'DONE' && styles.btnDone,
        ]}
        onPress={() => {
          if (val === 'DONE') {
            onSubmit(evaluateMath(expression));
          } else {
            handlePress(val);
          }
        }}
      >
        {val === 'DEL' ? (
          <Ionicons name="backspace-outline" size={24} color={Theme.colors.text} />
        ) : (
          <Text style={[
            styles.btnText, 
            isOperator && styles.btnTextOperator,
            val === 'DONE' && styles.btnTextDone,
            isAction && val !== 'DONE' && { color: '#EF4444' }
          ]}>
            {val}
          </Text>
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.row}>{['C', '/', '*', 'DEL'].map(v => renderButton(v))}</View>
      <View style={styles.row}>{['7', '8', '9', '-'].map(v => renderButton(v))}</View>
      <View style={styles.row}>{['4', '5', '6', '+'].map(v => renderButton(v))}</View>
      <View style={styles.rowHeader}>
        <View style={styles.colMain}>
          <View style={styles.row}>{['1', '2', '3'].map(v => renderButton(v))}</View>
          <View style={styles.row}>{['0', '.', '='].map(v => renderButton(v))}</View>
        </View>
        <View style={styles.colSide}>
          {renderButton('DONE', undefined, 1)}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9FAFB',
    padding: 8,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  },
  row: {
    flexDirection: 'row',
    height: 64,
    marginBottom: 8,
  },
  rowHeader: {
    flexDirection: 'row',
    height: 136, 
  },
  colMain: {
    flex: 3,
  },
  colSide: {
    flex: 1,
    marginLeft: 8,
  },
  btn: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 4,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  btnOperator: {
    backgroundColor: '#F3F4F6',
  },
  btnDone: {
    backgroundColor: Theme.colors.primary,
    height: '100%',
    marginHorizontal: 0,
    marginRight: 4,
  },
  btnText: {
    fontSize: 28,
    fontWeight: '500',
    color: '#111827',
  },
  btnTextOperator: {
    color: Theme.colors.primary,
    fontSize: 32,
    fontWeight: '400',
  },
  btnTextDone: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  }
});
