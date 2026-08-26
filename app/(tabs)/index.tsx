import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

interface Pessoa {
  id: number;
  nome: string;
  idade: string;
  cargo: string;
}

const pessoas: Pessoa[] = [
  { id: 1, nome: 'Ícaro Araújo', idade: '35', cargo: 'CEO' },
  { id: 2, nome: 'Eraldo Ribeiro', idade: '21', cargo: 'Desenvolvedor Junior' },
  { id: 3, nome: 'Wagner', idade: '23', cargo: 'Ser chatão e falar água' },
];

export default function ListaPerfisScreen() {
  const verPerfil = (pessoa: Pessoa) => {
    router.push({
      pathname: '/perfil',
      params: {
        nome: pessoa.nome,
        idade: pessoa.idade,
        cargo: pessoa.cargo,
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="people-outline" size={24} color="#008069" style={styles.headerIcon} />
        <Text style={styles.headerTitle}>Perfis de Usuários</Text>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {pessoas.map((pessoa) => (
          <View key={pessoa.id} style={styles.card}>
            <View style={styles.infoContainer}>
              <Text style={styles.nomeText}>{pessoa.nome}</Text>
              <Text style={styles.cargoText}>{pessoa.cargo}</Text>
            </View>

            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.8}
              onPress={() => verPerfil(pessoa)}
            >
              <Text style={styles.buttonText}>Ver Perfil</Text>
              <Ionicons name="person-outline" size={16} color="#fff" style={styles.buttonIcon} />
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  infoContainer: {
    flex: 1,
    paddingRight: 8,
  },
  nomeText: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  cargoText: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  button: {
    backgroundColor: '#008069',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  buttonIcon: {
    marginLeft: 6,
  },
});