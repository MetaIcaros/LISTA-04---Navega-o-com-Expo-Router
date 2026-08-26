import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ProdutoDetalheScreen() {
  const { nome, preco, descricao } = useLocalSearchParams<{
    nome: string;
    preco: string;
    descricao: string;
  }>();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhes do Produto</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Ionicons name="hardware-chip-outline" size={48} color="#008069" />
          </View>
          
          <Text style={styles.nome}>{nome}</Text>
          <Text style={styles.preco}>{preco}</Text>
          
          <View style={styles.divider} />
          
          <Text style={styles.descricaoTitle}>Descrição:</Text>
          <Text style={styles.descricao}>{descricao}</Text>
        </View>

        <TouchableOpacity 
          style={styles.button} 
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Ionicons name="arrow-back" size={18} color="#fff" style={styles.buttonIcon} />
          <Text style={styles.buttonText}>Voltar para Lista</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingTop: StatusBar.currentHeight || 20,
  },
  header: {
    height: 60,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  backButton: {
    marginRight: 12,
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#fff',
    width: '100%',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 2,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e6f4f1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 6,
  },
  preco: {
    fontSize: 20,
    fontWeight: '700',
    color: '#008069',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    width: '100%',
    backgroundColor: '#e2e8f0',
    marginVertical: 16,
  },
  descricaoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#64748b',
    alignSelf: 'flex-start',
    marginBottom: 6,
  },
  descricao: {
    fontSize: 16,
    color: '#334155',
    alignSelf: 'flex-start',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#008069',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 8,
    width: '100%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  buttonIcon: {
    marginRight: 8,
  },
});