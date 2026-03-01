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
import { RustLanguageData } from './data';

const AccordionItem = ({ title, content, isOpen, onToggle }) => {
  const [animation] = useState(new Animated.Value(isOpen ? 1 : 0));

  useEffect(() => {
    Animated.timing(animation, {
      toValue: isOpen ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isOpen]);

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
        <View style={styles.accordionContent}>
          <Text style={styles.accordionText}>{content}</Text>
        </View>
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
          <Text style={styles.headerIcon}>⚙️</Text>
          <Text style={styles.headerTitle}>Learn Rust</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.infoBanner}>
          <Text style={styles.infoBannerTitle}>📚 Comprehensive Learning Path</Text>
          <Text style={styles.infoBannerText}>
            Master Rust from basics to advanced. Tap any topic to expand.
          </Text>
        </View>

        {RustLanguageData.learn.chapters.map((chapter, chapterIndex) => (
          <View key={chapterIndex} style={styles.chapterSection}>
            <Text style={styles.chapterTitle}>{chapter.title}</Text>
            <Text style={styles.chapterDescription}>{chapter.description}</Text>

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
    fontWeight: '700',
    color: '#1F2937',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  infoBanner: {
    backgroundColor: '#FFF4E6',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  infoBannerTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#B45309',
    marginBottom: 4,
  },
  infoBannerText: {
    fontSize: 13,
    color: '#92400E',
    lineHeight: 18,
  },
  chapterSection: {
    marginBottom: 16,
  },
  chapterTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 4,
  },
  chapterDescription: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 12,
  },
  accordionContainer: {
    marginBottom: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  accordionHeader: {
    backgroundColor: '#F9FAFB',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  accordionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  accordionIcon: {
    fontSize: 14,
    fontWeight: '700',
    color: '#6B7280',
  },
  accordionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    flex: 1,
  },
  accordionContent: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  accordionText: {
    fontSize: 13,
    color: '#1F2937',
    lineHeight: 18,
  },
  bottomSpacing: {
    height: 20,
  },
});

export default LearnScreen;
