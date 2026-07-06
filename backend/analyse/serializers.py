from rest_framework import serializers
from .models import Country, SocioEnergyIndicator, ClusterResult, CountryCluster

class CountrySerializer(serializers.ModelSerializer):
    class Meta:
        model = Country
        fields = '__all__'

class SocioEnergyIndicatorSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocioEnergyIndicator
        fields = '__all__'

class ClusterResultSerializer(serializers.ModelSerializer):
    class Meta:
        model = ClusterResult
        fields = '__all__'

class CountryClusterSerializer(serializers.ModelSerializer):
    class Meta:
        model = CountryCluster
        fields = '__all__'
        