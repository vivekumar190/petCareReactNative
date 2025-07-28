import React, { useState, useMemo, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Chip, Searchbar, Text, useTheme, Button, ActivityIndicator, IconButton } from 'react-native-paper';
import { useApp } from '../../context/AppContext';
import { Doctor } from '../../types';
import { PetOwnerScreenProps } from '../../navigation/types';

type Props = PetOwnerScreenProps<'DoctorDirectory'>;

const SPECIALIZATIONS = [
  'General Checkup',
  'Vaccination',
  'Dental',
  'Surgery',
  'Skin Issues',
  'Behavioral Issues',
];

const LOCATIONS = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'];

export default function DoctorDirectory({ navigation }: Props) {
  const theme = useTheme();
  const { doctors } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecializations, setSelectedSpecializations] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  // Debug log for doctors
  useEffect(() => {
    console.log('DoctorDirectory - Available doctors:', doctors);
  }, [doctors]);

  const filteredDoctors = useMemo(() => {
    console.log('DoctorDirectory - Filtering doctors:', doctors.length);
    if (!doctors.length) {
      console.log('DoctorDirectory - No doctors available');
      return [];
    }

    const filtered = doctors.filter(doctor => {
      // Filter by search query (name or specializations)
      const matchesSearch = 
        doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doctor.specializations.some(spec => 
          spec.toLowerCase().includes(searchQuery.toLowerCase())
        );

      // Filter by selected specializations
      const matchesSpecializations = 
        selectedSpecializations.length === 0 ||
        selectedSpecializations.some(spec => 
          doctor.specializations.includes(spec)
        );

      // Filter by selected locations
      const matchesLocation = 
        selectedLocations.length === 0 ||
        selectedLocations.includes(doctor.location);

      return matchesSearch && matchesSpecializations && matchesLocation;
    }).sort((a, b) => b.rating - a.rating); // Sort by rating

    console.log('DoctorDirectory - Filtered doctors:', filtered.length);
    return filtered;
  }, [doctors, searchQuery, selectedSpecializations, selectedLocations]);

  const toggleSpecialization = (specialization: string) => {
    setSelectedSpecializations(prev => 
      prev.includes(specialization)
        ? prev.filter(s => s !== specialization)
        : [...prev, specialization]
    );
  };

  const toggleLocation = (location: string) => {
    setSelectedLocations(prev => 
      prev.includes(location)
        ? prev.filter(l => l !== location)
        : [...prev, location]
    );
  };

  const renderDoctorCard = (doctor: Doctor) => {
    // Get unique specializations from both doctor.specializations and schedule specializations
    const availableSpecializations = [...new Set([
      ...doctor.specializations,
      ...doctor.schedule.flatMap(s => s.specializations)
    ])];

    // Get available days from schedule
    const availableDays = doctor.schedule.map(s => {
      const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      return days[s.dayOfWeek];
    }).join(', ');

    return (
      <Card
        key={doctor.id}
        style={styles.doctorCard}
        onPress={() => navigation.navigate('DoctorDetails', { doctorId: doctor.id })}
      >
        <Card.Content>
          <Text variant="titleLarge">{doctor.name}</Text>
          <Text variant="bodyMedium" style={styles.location}>{doctor.location}</Text>
          
          <View style={styles.ratingContainer}>
            <Text variant="bodyMedium">Rating: {doctor.rating}/5</Text>
            <Text variant="bodyMedium" style={styles.experience}>{doctor.experience} years exp.</Text>
          </View>

          <View style={styles.specializationsContainer}>
            {availableSpecializations.map(spec => (
              <Chip key={spec} style={styles.specializationChip}>
                {spec}
              </Chip>
            ))}
          </View>

          <Text variant="bodySmall" style={styles.availability}>
            Available: {availableDays}
          </Text>

          <View style={styles.languages}>
            <Text variant="bodySmall">Languages: {doctor.languages.join(', ')}</Text>
          </View>

          <Button
            mode="contained"
            onPress={() => navigation.navigate('BookAppointment', { doctorId: doctor.id })}
            style={styles.bookButton}
          >
            Book Appointment
          </Button>
        </Card.Content>
      </Card>
    );
  };

  const renderActiveFilters = () => {
    if (selectedSpecializations.length === 0 && selectedLocations.length === 0) {
      return null;
    }

    return (
      <View style={styles.activeFilters}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {selectedSpecializations.map(spec => (
            <Chip
              key={spec}
              onClose={() => toggleSpecialization(spec)}
              style={styles.activeFilterChip}
            >
              {spec}
            </Chip>
          ))}
          {selectedLocations.map(loc => (
            <Chip
              key={loc}
              onClose={() => toggleLocation(loc)}
              style={styles.activeFilterChip}
            >
              {loc}
            </Chip>
          ))}
        </ScrollView>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search by name or specialization"
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
        />
        <IconButton
          icon={showFilters ? 'filter-off' : 'filter'}
          mode="contained"
          onPress={() => setShowFilters(!showFilters)}
        />
      </View>

      {renderActiveFilters()}

      {showFilters && (
        <Card style={styles.filtersCard}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.filterTitle}>Specializations</Text>
            <View style={styles.chipContainer}>
              {SPECIALIZATIONS.map(specialization => (
                <Chip
                  key={specialization}
                  selected={selectedSpecializations.includes(specialization)}
                  onPress={() => toggleSpecialization(specialization)}
                  style={styles.filterChip}
                >
                  {specialization}
                </Chip>
              ))}
            </View>

            <Text variant="titleMedium" style={[styles.filterTitle, styles.locationTitle]}>Locations</Text>
            <View style={styles.chipContainer}>
              {LOCATIONS.map(location => (
                <Chip
                  key={location}
                  selected={selectedLocations.includes(location)}
                  onPress={() => toggleLocation(location)}
                  style={styles.filterChip}
                >
                  {location}
                </Chip>
              ))}
            </View>
          </Card.Content>
        </Card>
      )}

      <ScrollView style={styles.doctorsList}>
        {loading ? (
          <ActivityIndicator style={styles.loading} />
        ) : filteredDoctors.length === 0 ? (
          <View style={styles.emptyState}>
            <Text variant="titleMedium">No doctors found</Text>
            <Text variant="bodyMedium" style={styles.emptyStateText}>
              Try adjusting your search criteria or filters
            </Text>
          </View>
        ) : (
          filteredDoctors.map(renderDoctorCard)
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  searchBar: {
    flex: 1,
    marginRight: 8,
  },
  activeFilters: {
    marginBottom: 8,
  },
  activeFilterChip: {
    marginRight: 8,
  },
  filtersCard: {
    marginBottom: 8,
  },
  filterTitle: {
    marginBottom: 8,
  },
  locationTitle: {
    marginTop: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterChip: {
    marginBottom: 0,
  },
  doctorsList: {
    flex: 1,
  },
  doctorCard: {
    marginBottom: 16,
  },
  location: {
    marginTop: 4,
    color: '#666',
  },
  ratingContainer: {
    flexDirection: 'row',
    marginTop: 8,
  },
  experience: {
    marginLeft: 16,
  },
  specializationsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
    gap: 4,
  },
  specializationChip: {
    marginBottom: 0,
  },
  availability: {
    marginTop: 8,
    color: '#666',
  },
  languages: {
    marginTop: 4,
    marginBottom: 8,
  },
  bookButton: {
    marginTop: 8,
  },
  loading: {
    marginTop: 32,
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 32,
  },
  emptyStateText: {
    marginTop: 8,
    color: '#666',
  },
}); 