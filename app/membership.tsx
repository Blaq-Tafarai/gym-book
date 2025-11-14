import { useTheme } from '@/contexts/ThemeContext';
import { mockMembershipPlans } from '@/mocks/data';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack } from 'expo-router';
import { Check, Sparkles } from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MembershipScreen() {
  const { colors } = useTheme();

  const handleSelectPlan = (planId: string) => {
    console.log('Selected plan:', planId);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Membership Plans',
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
          headerShadowVisible: false,
        }}
      />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={[styles.title, { color: colors.text }]}>Choose Your Plan</Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Unlock unlimited access to all gyms and classes
            </Text>
          </View>

          <View style={styles.plansContainer}>
            {mockMembershipPlans.map((plan) => (
              <View
                key={plan.id}
                style={[
                  styles.planCard,
                  { backgroundColor: colors.card },
                  plan.popular && styles.popularCard,
                ]}
              >
                {plan.popular && (
                  <View style={[styles.popularBadge, { backgroundColor: colors.primary }]}>
                    <Sparkles size={14} color="#FFFFFF" />
                    <Text style={styles.popularText}>Most Popular</Text>
                  </View>
                )}

                <Text style={[styles.planName, { color: colors.text }]}>{plan.name}</Text>
                <View style={styles.priceContainer}>
                  <Text style={[styles.price, { color: colors.text }]}>${plan.price}</Text>
                  {plan.originalPrice && (
                    <Text style={[styles.originalPrice, { color: colors.textSecondary }]}>
                      ${plan.originalPrice}
                    </Text>
                  )}
                </View>
                <Text style={[styles.duration, { color: colors.textSecondary }]}>
                  per {plan.duration === 'monthly' ? 'month' : plan.duration === 'quarterly' ? 'quarter' : 'year'}
                </Text>

                <View style={styles.benefitsContainer}>
                  {plan.benefits.map((benefit, idx) => (
                    <View key={idx} style={styles.benefit}>
                      <View style={[styles.checkIcon, { backgroundColor: `${colors.success}20` }]}>
                        <Check size={14} color={colors.success} strokeWidth={3} />
                      </View>
                      <Text style={[styles.benefitText, { color: colors.text }]}>
                        {benefit}
                      </Text>
                    </View>
                  ))}
                </View>

                <TouchableOpacity
                  style={styles.selectButton}
                  onPress={() => handleSelectPlan(plan.id)}
                  testID={`select-plan-${plan.id}`}
                >
                  {plan.popular ? (
                    <LinearGradient
                      colors={[colors.primary, colors.secondary]}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.buttonGradient}
                    >
                      <Text style={styles.selectButtonTextPrimary}>Choose Plan</Text>
                    </LinearGradient>
                  ) : (
                    <View style={[styles.buttonSecondary, { borderColor: colors.border }]}>
                      <Text style={[styles.selectButtonTextSecondary, { color: colors.text }]}>
                        Choose Plan
                      </Text>
                    </View>
                  )}
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700' as const,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
  },
  plansContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  planCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
  },
  popularCard: {
    borderWidth: 2,
    borderColor: '#FF6B35',
  },
  popularBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginBottom: 16,
  },
  popularText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600' as const,
  },
  planName: {
    fontSize: 24,
    fontWeight: '700' as const,
    marginBottom: 8,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 4,
  },
  price: {
    fontSize: 36,
    fontWeight: '700' as const,
  },
  originalPrice: {
    fontSize: 20,
    textDecorationLine: 'line-through',
  },
  duration: {
    fontSize: 14,
    marginBottom: 24,
  },
  benefitsContainer: {
    marginBottom: 24,
  },
  benefit: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  benefitText: {
    fontSize: 14,
    flex: 1,
  },
  selectButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  buttonGradient: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonSecondary: {
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 12,
  },
  selectButtonTextPrimary: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600' as const,
  },
  selectButtonTextSecondary: {
    fontSize: 16,
    fontWeight: '600' as const,
  },
});