import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  BackHandler,
  Animated,
} from 'react-native';
import { JavaScriptLanguageData } from './data';

const AccordionItem = ({ title, content, isOpen, onToggle }) => {
  const [animation] = useState(new Animated.Value(isOpen ? 1 : 0));

  useEffect(() => {
    Animated.timing(animation, {
      toValue: isOpen ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isOpen]);

  const maxHeight = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 400],
  });

  return (
    <View style={styles.accordionContainer}>
      <TouchableOpacity
        style={styles.accordionHeader}
        onPress={onToggle}
        activeOpacity={0.7}
      >
        <View style={styles.accordionTitleRow}>
          <Text style={styles.accordionIcon}>{isOpen ? '▼' : '▶'}</Text>
          <Text style={styles.accordionTitle}>{title}</Text>
        </View>
      </TouchableOpacity>

      {isOpen && (
        <Animated.View style={[styles.accordionContent, { maxHeight }]}>
          <Text style={styles.accordionText}>{content}</Text>
        </Animated.View>
      )}
    </View>
  );
};

const LearnScreen = ({ onBack }) => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      onBack && onBack();
      return true;
    });
    return () => backHandler.remove();
  }, [onBack]);

  const handleToggle = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>📝</Text>
          <Text style={styles.headerTitle}>Learn JavaScript</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Info Banner */}
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerTitle}>📚 Comprehensive Learning Path</Text>
          <Text style={styles.infoBannerText}>
            Master JavaScript from basics to advanced. Tap any topic to expand.
          </Text>
        </View>

        {/* Chapters */}
        {JavaScriptLanguageData.learn.chapters.map((chapter, chapterIndex) => (
          <View key={chapterIndex} style={styles.chapterSection}>
            <Text style={styles.chapterTitle}>{chapter.title}</Text>
            <Text style={styles.chapterDescription}>{chapter.description}</Text>

            {/* Topics as Accordions */}
            {chapter.topics.map((topic, topicIndex) => (
              <AccordionItem
                key={topicIndex}
                title={topic.name}
                content={topic.content}
                isOpen={
                  expandedIndex ===
                  `${chapterIndex}-${topicIndex}`
                }
                onToggle={() =>
                  handleToggle(`${chapterIndex}-${topicIndex}`)
                }
              />
            ))}
          </View>
        ))}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0052CC',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerIcon: {
    fontSize: 28,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },
  infoBanner: {
    backgroundColor: '#E3F2FD',
    borderLeftWidth: 4,
    borderLeftColor: '#0052CC',
    borderRadius: 12,
    padding: 14,
    marginBottom: 24,
  },
  infoBannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0052CC',
    marginBottom: 6,
  },
  infoBannerText: {
    fontSize: 13,
    color: '#1a1a1a',
    lineHeight: 20,
  },
  chapterSection: {
    marginBottom: 28,
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  chapterDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 14,
    lineHeight: 18,
  },
  accordionContainer: {
    marginBottom: 10,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#fff',
  },
  accordionHeader: {
    paddingVertical: 14,
    paddingHorizontal: 14,
    backgroundColor: '#F8F9FA',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  accordionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  accordionIcon: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0052CC',
    width: 14,
  },
  accordionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
    flex: 1,
  },
  accordionContent: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: '#fff',
  },
  accordionText: {
    fontSize: 13,
    color: '#333',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 20,
  },
});

export default LearnScreen;
