<!-- src/pages/Dashboard.vue -->
<template>
  <div class="p-6"> <h1 class="text-2xl font-semibold">Dashboard</h1> </div>
  <!-- Crea una tabla con 20 datos de productos random -->
    <div class="mt-6">
        <table class="min-w-full divide-y divide-zinc-200 dark:divide-zinc-800">
        <thead>
            <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Product</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Price</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-zinc-500 uppercase tracking-wider">Category</th>
            </tr>
        </thead>
        <tbody class="bg-white dark:bg-zinc-900 divide-y divide-zinc-200 dark:divide-zinc-800">
            <!-- Example row -->
            <tr v-for="i in 20" :key="i">
            <td class="px-6 py-4 whitespace-nowrap">Product {{ i }}</td>
            <td class="px-6 py-4 whitespace-nowrap">${{ (Math.random() * 100).toFixed(2) }}</td>
            <td class="px-6 py-4 whitespace-nowrap">Category {{ Math.ceil(Math.random() * 5) }}</td>
            </tr>
        </tbody>
        </table>
    </div>
</template>
