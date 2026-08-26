import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const produtos = [
  { id: 1, nome: 'Notebook', preco: 'R$ 3.500', descricao: 'Intel i5, 8GB RAM, SSD 256GB' },
  { id: 2, nome: 'Mouse', preco: 'R$ 150', descricao: 'Sem fio, ergonômico, bateria de longa duração' },
  { id: 3, nome: 'Teclado', preco: 'R$ 200', descricao: 'Mecânico, RGB, switches azuis' },
];

export default function ListaProdutosScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="storefront-outline" size={24} color="#008069" style={styles.headerIcon} />
        <Text style={styles.headerTitle}>Catálogo de Produtos</Text>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {produtos.map((produto) => (
          <View key={produto.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.produtoNome}>{produto.nome}</Text>
              <Text style={styles.produtoPreco}>{produto.preco}</Text>
            </View>

            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.8}
              onPress={() =>
                router.push({
                  pathname: '/(tabs)/produto-detalhe',
                  params: {
                    nome: produto.nome,
                    preco: produto.preco,
                    descricao: produto.descricao,
                  },
                } as any)
              }
            >
              <Text style={styles.buttonText}>Ver Detalhes</Text>
              <Ionicons name="chevron-forward" size={16} color="#fff" style={styles.buttonIcon} />
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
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
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  headerIcon: {
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0f172a',
  },
  listContainer: {
    padding: 20,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  produtoNome: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  produtoPreco: {
    fontSize: 16,
    fontWeight: '700',
    color: '#008069',
  },
  button: {
    backgroundColor: '#008069',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  buttonIcon: {
    marginLeft: 4,
  },
});