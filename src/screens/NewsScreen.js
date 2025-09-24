import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons as Icon } from '@expo/vector-icons';

const NewsScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Development', 'Nutrition', 'Sleep', 'Safety', 'Activities'];

  const articles = [
    {
      id: 1,
      title: 'Understanding Your Toddler\'s Language Development',
      summary: 'Learn about the key milestones in language development and how to support your child\'s communication skills.',
      category: 'Development',
      readTime: '5 min read',
      imageIcon: 'psychology',
      date: '2024-01-15',
    },
    {
      id: 2,
      title: 'Healthy Eating Habits for Toddlers',
      summary: 'Tips and strategies for establishing healthy eating habits and dealing with picky eaters.',
      category: 'Nutrition',
      readTime: '7 min read',
      imageIcon: 'restaurant',
      date: '2024-01-14',
    },
    {
      id: 3,
      title: 'Creating a Safe Sleep Environment',
      summary: 'Everything you need to know about safe sleep practices for toddlers and establishing good sleep routines.',
      category: 'Sleep',
      readTime: '4 min read',
      imageIcon: 'bedtime',
      date: '2024-01-13',
    },
    {
      id: 4,
      title: 'Fun Indoor Activities for Rainy Days',
      summary: 'Creative and educational activities to keep your toddler engaged when you can\'t go outside.',
      category: 'Activities',
      readTime: '6 min read',
      imageIcon: 'sports-esports',
      date: '2024-01-12',
    },
    {
      id: 5,
      title: 'Childproofing Your Home: Essential Safety Tips',
      summary: 'A comprehensive guide to making your home safe for curious toddlers who are learning to explore.',
      category: 'Safety',
      readTime: '8 min read',
      imageIcon: 'security',
      date: '2024-01-11',
    },
    {
      id: 6,
      title: 'Motor Skills Development: What to Expect',
      summary: 'Understanding gross and fine motor skill development milestones for children aged 12-24 months.',
      category: 'Development',
      readTime: '5 min read',
      imageIcon: 'directions-run',
      date: '2024-01-10',
    },
  ];

  const filteredArticles = selectedCategory === 'All' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric'
    });
  };

  const renderArticle = ({ item }) => (
    <TouchableOpacity style={styles.articleCard}>
      <View style={styles.articleImageContainer}>
        <View style={styles.placeholderImage}>
          <Icon name={item.imageIcon} size={40} color="#6B73FF" />
        </View>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{item.category}</Text>
        </View>
      </View>
      <View style={styles.articleContent}>
        <Text style={styles.articleTitle}>{item.title}</Text>
        <Text style={styles.articleSummary}>{item.summary}</Text>
        <View style={styles.articleMeta}>
          <Text style={styles.readTime}>{item.readTime}</Text>
          <Text style={styles.articleDate}>{formatDate(item.date)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Category Filter */}
      <View style={styles.filterContainer}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterScrollView}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.filterButton,
                selectedCategory === category && styles.filterButtonActive
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.filterButtonText,
                selectedCategory === category && styles.filterButtonTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Featured Article */}
      {selectedCategory === 'All' && (
        <View style={styles.featuredSection}>
          <Text style={styles.featuredTitle}>Featured Article</Text>
          <TouchableOpacity style={styles.featuredCard}>
            <View style={styles.featuredImageContainer}>
              <View style={styles.featuredPlaceholderImage}>
                <Icon name="star" size={50} color="#FFD700" />
              </View>
            </View>
            <View style={styles.featuredContent}>
              <Text style={styles.featuredArticleTitle}>
                Complete Guide to Toddler Development
              </Text>
              <Text style={styles.featuredSummary}>
                Everything you need to know about supporting your child's growth during these crucial early years.
              </Text>
              <View style={styles.featuredMeta}>
                <Icon name="schedule" size={16} color="#666" />
                <Text style={styles.featuredReadTime}>12 min read</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* Articles List */}
      <View style={styles.articlesSection}>
        <Text style={styles.sectionTitle}>
          {selectedCategory === 'All' ? 'Latest Articles' : `${selectedCategory} Articles`}
        </Text>
        <FlatList
          data={filteredArticles}
          renderItem={renderArticle}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.articlesList}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  filterContainer: {
    backgroundColor: 'white',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  filterScrollView: {
    paddingHorizontal: 16,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 12,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  filterButtonActive: {
    backgroundColor: '#6B73FF',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  featuredSection: {
    padding: 16,
  },
  featuredTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  featuredCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featuredImageContainer: {
    height: 120,
    position: 'relative',
  },
  featuredPlaceholderImage: {
    flex: 1,
    backgroundColor: '#E8EAFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  featuredContent: {
    padding: 16,
  },
  featuredArticleTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  featuredSummary: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  featuredMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featuredReadTime: {
    marginLeft: 4,
    fontSize: 12,
    color: '#666',
  },
  articlesSection: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  articlesList: {
    paddingBottom: 20,
  },
  articleCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  articleImageContainer: {
    height: 100,
    position: 'relative',
  },
  placeholderImage: {
    flex: 1,
    backgroundColor: '#E8EAFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(107, 115, 255, 0.9)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: 'white',
    fontSize: 10,
    fontWeight: '500',
  },
  articleContent: {
    padding: 16,
  },
  articleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  articleSummary: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  articleMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  readTime: {
    fontSize: 12,
    color: '#6B73FF',
    fontWeight: '500',
  },
  articleDate: {
    fontSize: 12,
    color: '#666',
  },
});

export default NewsScreen;
